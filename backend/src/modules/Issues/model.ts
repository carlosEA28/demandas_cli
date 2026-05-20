import {t} from "elysia"

export const IssueModel = {
    issueResponse: t.Object({
        issueUrl: t.String(),
        repoUrl: t.String(),
        issueNumber: t.Number(),
        issueState: t.String(),
        issueTitle: t.String(),
        issueBody: t.String(),
        issuingUser:t.Object({
            login: t.String(),
            id: t.String(),
            avatarUrl: t.String(),
        }),
        pinnedComment: t.Optional(t.String()),
        labels: t.Object({
            color: t.String()
        }),
        assignees: t.Array(t.Object({
            assigneeLogin: t.String(),
            assigneeAvatarUrl: t.String(),
            id: t.String(),
        }))
    })
}
