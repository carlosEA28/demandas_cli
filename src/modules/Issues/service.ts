import { HttpProvider } from "../../http";

export class IssuesService {
    constructor(
        private httpProvider: HttpProvider
    ) {}

    async ListUserRepositories(user: string) {
        const repos =
            await this.httpProvider.ListUserRepositories(user)

        if (!repos?.length) {
            throw new Error(
                `No repositories found for user ${user}`
            )
        }

        return repos
    }

    async FetchRepoIssues(
        owner: string,
        repo: string
    ) {
        const issues =
            await this.httpProvider.ListRepositoryIssues(
                owner,
                repo
            )

        if (!issues ) {
            throw new Error(
                `The repository ${owner}/${repo} has no issues or is not accessible.`
            )
        }

        return issues
    }
}