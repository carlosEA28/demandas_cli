import {httpInterface} from "./interface";
import {IssueResponse,RepositoryResponse} from "../modules/Issues/model";
import axios from 'axios'

export class HttpProvider implements httpInterface {
    async ListUserRepositories(user:string): Promise<RepositoryResponse[]> {
        const perPage = 100
        let page = 1
        const all: any[] = []

        while (true) {
            const resp = await axios.get(`${process.env.GITHUB_BASE_URL}/${user}/repos`, {
                timeout: 10000,
                params: {
                    per_page: perPage,
                    page,
                    affiliation: 'owner,collaborator,organization_member',
                    visibility: 'all'
                },
                headers: {
                    'Accept': 'application/vnd.github.v3+json',
                    'Authorization': `token ${process.env.GITHUB_TOKEN}`
                }
            })

            const data = Array.isArray(resp.data) ? resp.data as any[] : ([] as any[])
            if (!data || data.length === 0) break
            all.push(...data)
            if (data.length < perPage) break
            page++
        }

        // Map to RepositoryResponse type
        return all.map(r => ({
            id: String(r.id),
            name: r.name,
            fullName: r.full_name,
            private: Boolean(r.private),
            htmlUrl: r.html_url,
            description: r.description || undefined,
            fork: Boolean(r.fork),
            owner: {
                login: r.owner?.login || '',
                id: String(r.owner?.id || ''),
                avatarUrl: r.owner?.avatar_url || ''
            },
            permissions: r.permissions ? {
                admin: Boolean(r.permissions.admin),
                push: Boolean(r.permissions.push),
                pull: Boolean(r.permissions.pull),
            } : undefined
        })) as RepositoryResponse[]
    }
    async GetRepository(owner:string, repoName:string): Promise<RepositoryResponse> {
        const resp = await axios.get(`${process.env.GITHUB_BASE_URL}/repos/${owner}/${repoName}`, {
            timeout: 5000,
            headers: {
                'Accept': 'application/vnd.github.v3+json',
                'Authorization': `token ${process.env.GITHUB_TOKEN}`
            }
        })

        const r = resp.data
        return {
            id: String(r.id),
            name: r.name,
            fullName: r.full_name,
            private: Boolean(r.private),
            htmlUrl: r.html_url,
            description: r.description || undefined,
            fork: Boolean(r.fork),
            owner: {
                login: r.owner?.login || '',
                id: String(r.owner?.id || ''),
                avatarUrl: r.owner?.avatar_url || ''
            },
            permissions: r.permissions ? {
                admin: Boolean(r.permissions.admin),
                push: Boolean(r.permissions.push),
                pull: Boolean(r.permissions.pull),
            } : undefined
        } as RepositoryResponse
    }
    async ListRepositoryIssues(owner:string, repoName:string): Promise<IssueResponse> {

        const response = await axios.get(`${process.env.GITHUB_BASE_URL}/repos/${owner}/${repoName}/issues`, {
            timeout: 5000,//5 seconds timeout
            headers: {
                'Accept': 'application/vnd.github.v3+json',
                'Authorization': `token ${process.env.GITHUB_TOKEN}`
            }
        });
        const issues = Array.isArray(response.data) ? response.data as any[] : ([] as any[])

        if (!issues || issues.length === 0) {
            throw new Error(`No issues found for ${owner}/${repoName}`)
        }

        const first = issues[0]
        const openIssues = issues.filter(i => i.state === 'open').length
        const closedIssues = issues.filter(i => i.state === 'closed').length
        const labels = (first.labels && first.labels.length > 0) ? { color: first.labels[0].color || '' } : { color: '' }
        const assignees = (first.assignees || []).map((a: any) => ({
            assigneeLogin: a.login,
            assigneeAvatarUrl: a.avatar_url,
            id: String(a.id)
        }))

        return {
            issueUrl: first.html_url || first.url,
            repoUrl: `https://github.com/${owner}/${repoName}`,
            issueNumber: first.number,
            issueState: first.state,
            issueTitle: first.title,
            issueBody: first.body || '',
            issuingUser: {
                login: first.user?.login || '',
                id: String(first.user?.id || ''),
                avatarUrl: first.user?.avatar_url || ''
            },
            pinnedComment: undefined,
            labels,
            assignees,
            repository: {
                repoOwner: owner,
                repoName: repoName
            },
            openIssues,
            closedIssues
        }

    }

}