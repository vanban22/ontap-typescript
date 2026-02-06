export interface ITask{
    id: string,
    title: string,
    dueDate:string,
    priority: string,
    status: boolean | string
}
export type TaskInput = Omit <ITask,"id">