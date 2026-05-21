import {IssueResponse,RepositoryResponse} from '../modules/Issues/model'


export interface httpInterface {
    ListUserRepositories(user:string): Promise<RepositoryResponse[]>
    GetRepository(owner:string, repoName:string): Promise<RepositoryResponse>
    ListRepositoryIssues(owner:string,repoName:string): Promise<IssueResponse>
}