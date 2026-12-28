export interface IRedirectURLUseCase{
    handle(shortURL: string): Promise<string>

}