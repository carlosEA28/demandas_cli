import {t, UnwrapSchema} from "elysia"

export const IssueModel = {
    issueResponse: t.Object({
        issueUrl: t.String(),
        repoUrl: t.String(),
        issueNumber: t.Number(),
        issueState: t.String(),
        issueTitle: t.String(),
        issueBody: t.String(),
        issuingUser: t.Object({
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
        })),
        repository: t.Object({
            repoOwner: t.String(),
            repoName: t.String(),
        }),
        openIssues: t.Number(),
        closedIssues: t.Number(),
    }),

    repoResponse: t.Object({
        id: t.String(),
        name: t.String(),
        fullName: t.String(),
        private: t.Boolean(),
        htmlUrl: t.String(),
        description: t.Optional(t.String()),
        fork: t.Boolean(),
        owner: t.Object({
            login: t.String(),
            id: t.String(),
            avatarUrl: t.String(),
        }),
        permissions: t.Optional(t.Object({
            admin: t.Boolean(),
            push: t.Boolean(),
            pull: t.Boolean(),
        })),
    }),
}

export type IssueResponse = UnwrapSchema<typeof IssueModel.issueResponse>
export type RepositoryResponse = UnwrapSchema<typeof IssueModel.repoResponse>