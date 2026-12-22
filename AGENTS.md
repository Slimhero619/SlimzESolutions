# SES website engineering rules

1. Before a change, name the user action, expected result, nearby behavior to preserve and evidence that would prove success. Start with [the feature map](quality/README.md).
2. Check the changed flow the way a user would. Use isolated sample data. Run `python3 quality/verify.py` from the repository root after setup. Extend the browser journey if it misses the changed behavior. Save evidence of the result.
3. Request an independent check in a fresh context before recommending a merge. Supply the requirements, diff and reproduction steps. The reviewer should rerun the scenario and try an adjacent failure. Report a pending review if no second reviewer is available.
4. Match oversight to impact. Keep local experiments reversible. Confirm authorization for the exact action and target before publishing, deploying, sending messages, charging money, changing permissions or deleting shared data. Keep real secrets and customer records out of tests and screenshots.
5. Turn each reproducible correction into a regression test. Demonstrate failure on the faulty version or an isolated simulation, then success on the fix. Avoid changing expected results merely to get a pass. Document any remaining manual check for subjective issues.

Use the production build in slimzz-ses-site. Confirm approved prices and the contact destination before changing expectations. Keep the embedded demo isolated with fictional data. Never send mail during verification.

Report the revision, expected and observed results, commands, evidence location, review status and limitations. Mark skipped, blocked and simulated checks explicitly. A successful local run does not authorize a release.
