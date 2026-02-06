import  { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import type { ITask } from '../interface/Task'
import toast from 'react-hot-toast';
import axios from 'axios';

function List() {
  const [tasks, setTasks] = useState<ITask[]>([]);
  useEffect(() => {
    const getAllTasks = async () => {
      try {
        const { data } = await axios.get(`http://localhost:3000/tasks`);
        console.log(data);
        if (data) {
          setTasks(data)
        }

      } catch (error: any) {
        console.log(error);
        toast.error(error)
      }
    }
    getAllTasks()
  }, [])
  const handleDelete = async (id:string)=>{
    try {
      if(!id) return
      if(window.confirm("bạn có muốn xóa")){
        const res = await axios.delete(`http://localhost:3000/tasks/${id}`)
        if(res.status == 200){
          toast.success("thành côgn");
          setTasks((prev: ITask[])=>{
            return prev.filter((item:ITask)=> item.id !=id)
          })
        }
      }
    } catch (error) {
      console.log(error);
      toast.error("thấy bại")
    }
    
  }
  return (
    <div className="max-w-7xl mx-auto bg-white rounded-lg shadow">
      {/* Header */}
      <div className="p-4 border-b flex items-center justify-between">
        <h2 className="text-2xl font-semibold text-gray-800"> Danh sách task </h2>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full border-collapse">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-lg font-medium text-gray-600">STT</th>
              <th className="px-4 py-3 text-left text-lg font-medium text-gray-600">Ten cong viec</th>
              <th className="px-4 py-3 text-left text-lg font-medium text-gray-600">thời gian</th>
              <th className="px-4 py-3 text-left text-lg font-medium text-gray-600">mức độ</th>
              <th className="px-4 py-3 text-left text-lg font-medium text-gray-600">Trạng thái</th>
              <th className="px-4 py-3 text-left text-lg font-medium text-gray-600"></th>
            </tr>
          </thead>

          <tbody className="divide-y text-lg">
            {tasks && tasks.map((item: ITask,index: number) => {
              return (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">{index+1}</td>
                  <td className="px-4 py-3 font-medium text-gray-800">{item.title}</td>
                  <td className="px-4 py-3">{item.dueDate}</td>
                  <td className="px-4 py-3">{item.priority}</td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-1 text-sm rounded bg-red-100 text-red-700">
                      {item.status ?"hoan thanh" : "chưa hoan thành"}
                    </span>
                  </td>
                 

                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <Link
                        to=""
                        className="px-3 py-1 text-lg bg-blue-500 text-white rounded hover:bg-blue-600"
                      >
                        Chi tiết
                      </Link>

                      <Link
                        to={`/tasks/edit/${item.id}`}
                        className="px-3 py-1 text-lg bg-yellow-500 text-white rounded hover:bg-yellow-600"
                      >
                        Sửa
                      </Link>

                      <button
                      onClick={()=>{handleDelete(item.id)}}
                        className="px-3 py-1 text-lg bg-red-500 text-white rounded hover:bg-red-600"
                      >
                        Xóa
                      </button>
                    </div>
                  </td>
                </tr>
              )
            })}


          </tbody>
        </table>
      </div>
    </div>

  )
}

export default List