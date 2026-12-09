"""Stop personal details from reaching this public repository.

    python tools/privacy_check.py               every tracked file at HEAD
    python tools/privacy_check.py --range A..B  the commits in A..B: every added line, the
                                                messages, and the author and committer
    python tools/privacy_check.py --pre-push    as .githooks/pre-push (reads the refs on stdin;
                                                checks the branch names too)
    python tools/privacy_check.py --text LABEL  the text on stdin (CI: a PR's title and body)

Binary files are searched for the personal patterns only, as single-byte and UTF-16 text.

The personal patterns (the test phones, the owner's identity, device names) are not in this
file. They come from tools/privacy-deny.txt (git-ignored; one regex per line, # for comments)
and from the PRIVACY_DENY environment variable (same format; CI fills it from a repository
secret). The generic patterns below name nobody, so they live here.

A hit is reported by place and pattern number only, never by its text, so a public CI log
cannot repeat what it caught. Exit status 1 on any hit. Standard library only.
"""
import os
import re
import subprocess
import sys
from pathlib import Path

ZERO = "0" * 40
GENERIC = {
    "private key": r"-----BEGIN [A-Z ]*PRIVATE KEY-----",
    "access token": r"\b(ghp_[A-Za-z0-9]{36}|github_pat_\w{22,}|AKIA[0-9A-Z]{16}|AIza[\w-]{35}|sk-ant-[\w-]{20,})",
    # Absolute paths only: the app's own ui/screens/home/ is not someone's home folder.
    "user folder path": r"(?i)(?<![\w.-])([a-z]:[\\/]+users[\\/]+(?!<)\w|/c/users/(?!<)\w|/home/(?!runner\b|<)\w)",
    "signing password": r"(?i)(store|key)Password\s*=\s*['\"](?!android['\"])",
    "email address": r"(?i)\b(?!noreply@)[\w.+-]+@(?!example\.(com|org|net)\b)(?![\w.-]*noreply)[\w-]+(\.[\w-]+)*\.[a-z]{2,}\b",
}
# Allowed commit identities: GitHub's noreply addresses only.
IDENTITY_OK = re.compile(r"(?i)^(\d+\+)?[\w.-]+@users\.noreply\.github\.com$|^noreply@github\.com$")


def git(*args, stdin=None):
    r = subprocess.run(["git", *args], capture_output=True, input=stdin)
    if r.returncode != 0:
        sys.exit(f"git {' '.join(args)} failed: {r.stderr.decode('utf-8', 'replace').strip()}")
    return r.stdout


def patterns():
    root = Path(git("rev-parse", "--show-toplevel").decode().strip())
    lines = []
    deny = root / "tools" / "privacy-deny.txt"
    if deny.exists():
        lines += deny.read_text(encoding="utf-8").splitlines()
    lines += os.environ.get("PRIVACY_DENY", "").splitlines()
    private = [l.strip() for l in lines if l.strip() and not l.strip().startswith("#")]
    if not private:
        print("warning: no personal patterns loaded (tools/privacy-deny.txt or PRIVACY_DENY); "
              "only the generic checks run", file=sys.stderr)
    named = []
    for i, p in enumerate(dict.fromkeys(private), 1):
        try:
            named.append((f"private #{i}", re.compile(p, re.I)))
        except re.error:
            # Not the pattern or the error text: either would print the secret into the log.
            sys.exit(f"private #{i} is not a valid regular expression; fix it in the deny list")
    return named + [(name, re.compile(p)) for name, p in GENERIC.items()]


def binary_text(data):
    """A binary file's readable strings, as single-byte and UTF-16 text, for the personal patterns."""
    return data.decode("latin-1") + "\n" + data.decode("utf-16-le", "replace")


def scan(text, where, rules, hits, generic=True):
    for name, rx in rules:
        if (generic or name.startswith("private")) and rx.search(text):
            hits.append(f"{where}  [{name}]")


def check_tree(rules, hits):
    for path in git("ls-files", "-z").decode().split("\0"):
        if not path or not os.path.isfile(path):
            continue
        scan(path, f"{path} (file name)", rules, hits, generic=False)
        data = Path(path).read_bytes()
        if b"\0" in data[:8000]:
            scan(binary_text(data), f"{path} (binary)", rules, hits, generic=False)
            continue
        for n, line in enumerate(data.decode("utf-8", "replace").splitlines(), 1):
            scan(line, f"{path}:{n}", rules, hits)


def check_commits(revs, rules, hits):
    fmt = "%x01%h%x00%an%x00%ae%x00%cn%x00%ce%x00%B%x02"
    log = git("log", "-p", "-U0", "--no-color", "--no-ext-diff", f"--format={fmt}", *revs)
    for chunk in log.decode("utf-8", "replace").split("\x01")[1:]:
        head, _, diff = chunk.partition("\x02")
        sha, an, ae, cn, ce, msg = head.split("\0", 5)
        for role, name, email in (("author", an, ae), ("committer", cn, ce)):
            if not IDENTITY_OK.match(email):
                hits.append(f"commit {sha}: {role} email is not a GitHub noreply address")
            scan(name, f"commit {sha}: {role} name", rules, hits, generic=False)
        for n, line in enumerate(msg.splitlines(), 1):
            scan(line, f"commit {sha}: message line {n}", rules, hits)
        path = None
        for line in diff.splitlines():
            if line.startswith("+++ "):
                path = line[6:] if line.startswith("+++ b/") else line[4:]
                scan(path, f"commit {sha}: {path} (file name)", rules, hits, generic=False)
            elif line.startswith("+"):
                scan(line[1:], f"commit {sha}: {path} (added line)", rules, hits)
        # git log -p shows no lines for a binary file, so read those blobs whole.
        for row in git("diff-tree", "--root", "-r", "--no-commit-id", "--numstat", "-z",
                       sha).decode("utf-8", "replace").split("\0"):
            if row.startswith("-\t-\t"):
                blob = row[4:]
                data = subprocess.run(["git", "cat-file", "-p", f"{sha}:{blob}"],
                                      capture_output=True).stdout
                scan(binary_text(data), f"commit {sha}: {blob} (binary)", rules, hits, generic=False)


def main():
    args = sys.argv[1:]
    rules = patterns()
    hits = []
    if not args:
        check_tree(rules, hits)
    elif args[0] == "--range" and len(args) == 2:
        check_commits([args[1]], rules, hits)
    elif args[0] == "--text" and len(args) == 2:
        # PR titles and bodies (CI pipes them in): public text that is not in any commit.
        for n, line in enumerate(sys.stdin.read().splitlines(), 1):
            scan(line, f"{args[1]} line {n}", rules, hits)
    elif args[0] == "--pre-push":
        for ref in sys.stdin.read().splitlines():
            _, local, remote_ref, remote = ref.split()
            # This runs locally only, so the ref can be named.
            scan(remote_ref, f"{remote_ref} (branch or tag name)", rules, hits, generic=False)
            if local == ZERO:
                continue  # a branch deletion carries nothing new
            revs = [local, "--not", "--remotes"] if remote == ZERO else [f"{remote}..{local}"]
            check_commits(revs, rules, hits)
    else:
        sys.exit(__doc__)
    if hits:
        print("Stopped: personal details found (place and pattern only):\n  " + "\n  ".join(hits))
        sys.exit(1)
    print("Privacy check: clean.")


if __name__ == "__main__":
    main()
