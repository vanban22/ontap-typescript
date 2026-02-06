import { useState } from 'react'
import { useForm } from 'react-hook-form'
import type { TaskInput } from '../interface/Task'
import toast from 'react-hot-toast'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

function Add() {
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<TaskInput>()
  const nav = useNavigate();
  const onSubmit = async (value: TaskInput) => {
    try {
      const res = await axios.post(`http://localhost:3000/tasks`, {
        ...value,
        status: value.status == "true" ? true : false
      })
      if (res.status == 201) {
        toast.success("thàn cong");
        nav('/tasks')
      }
    } catch (error) {
      console.log(error);

      toast.error("them that bai")
    }
  }
  return (
    <div className="max-w-4xl mx-auto bg-white rounded-lg shadow">
      {/* Header */}
      <div className="p-4 border-b flex justify-between items-center">
        <h2 className="text-2xl font-semibold text-gray-800"> Thêm task </h2>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="p-4 space-y-5 text-lg">
        {/* Title */}
        <div>
          <label className="block mb-1 font-medium text-gray-700">
            Title
          </label>
          <input
            {...register("title", {
              required: "khong để trống"
            })}
            type="text"
            placeholder="Nhập tiêu đề task"
            className="border w-full p-2 rounded focus:outline-none focus:ring-2 focus:ring-green-400"
          />
          {errors.title && (<span className='text-red-500'>{errors.title.message}</span>)}
        </div>

        {/* Due date */}
        <div>
          <label className="block mb-1 font-medium text-gray-700">
            Due date
          </label>
          <input
            {...register("dueDate", {
              required: "khong để trống"
            })}
            type="date"
            className="border w-full p-2 rounded focus:outline-none focus:ring-2 focus:ring-green-400"
          />
          {errors.dueDate && (<span className='text-red-500'>{errors.dueDate.message}</span>)}

        </div>

        {/* Priority */}
        <div>
          <label className="block mb-1 font-medium text-gray-700"> Priority </label>
          <select
            {...register("priority", {
              required: "khong để trống"
            })}
            className="border w-full p-2 rounded focus:outline-none focus:ring-2 focus:ring-green-400"
          >
            <option></option>
            <option value={"low"}>Low</option>
            <option value={"medium"}>Medium</option>
            <option value={"high"}>High</option>
          </select>
          {errors.priority && (<span className='text-red-500'>{errors.priority.message}</span>)}

        </div>

        {/* Status */}
        <div>
          <label className="block mb-2 text-lg font-medium text-gray-700"> Trạng thái </label>

          <div className="flex items-center gap-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input {...register("status", {
                required: "khong để trống"
              })} type="radio" name="status" value="true" className="accent-blue-500 w-4 h-4" defaultChecked />
              <span className="text-lg">Hoàn thành</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input {...register("status", {
                required: "khong để trống"
              })} type="radio" name="status" value="false" className="accent-blue-500 w-4 h-4" />
              <span className="text-lg">chưa</span>
            </label>
            {errors.status && (<span className='text-red-500'>{errors.status.message}</span>)}

          </div>
        </div>

        {/* Button */}
        <div className="pt-2">
          <button
            type="submit"
            className="px-6 py-2 bg-green-600 text-white rounded hover:bg-green-700"
          > Lưu </button>
        </div>
      </form>
    </div>

  )
}

export default Add