import { useForm } from 'react-hook-form';
import type { LoginInput } from '../interface/User';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';

function Login() {
    const {
    register,
    handleSubmit,
    formState: { errors },
    
  } = useForm<LoginInput>()
  const nav= useNavigate();
  const onSubmit = async(value: LoginInput) => {
    console.log(value);
    try {
      const res = await axios.post(`http://localhost:3000/login`,value)
      if(res.status==200){
        toast.success("đnhap thành công")
        localStorage.setItem("token",res.data.accessToken)
        nav('/tasks')
      }
    } catch (error) {
      toast.error("đki thất bại")
    }

  }
  return (
    <div className="max-w-4xl mx-auto bg-white rounded-lg shadow">
      {/* Header */}
      <div className="p-4 border-b flex justify-between items-center">
        <h2 className="text-2xl font-semibold text-gray-800">đăng nhập </h2>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="p-4 space-y-5 text-lg">
       

        <div>
          <label className="block mb-1 font-medium text-gray-700"> email </label>
          <input
            {...register("email", {
              required: "khong để trống",
              pattern: {
                value: /^\S+@\S+\.\S+$/,
                message: "sai định dạng email"
              }
            })}
            type="text"
            placeholder="Nhập tiêu đề task"
            className="border w-full p-2 rounded focus:outline-none focus:ring-2 focus:ring-green-400" />
          {errors.email && (<span className='text-red-500'>{errors.email.message}</span>)}
        </div>

        <div>
          <label className="block mb-1 font-medium text-gray-700"> password </label>
          <input
            {...register("password", {
              required: "khong để trống",
              minLength: {
                value: 6,
                message: "cần có 6 kí tự"
              }
            })}
            type="text"
            placeholder="Nhập tiêu đề task"
            className="border w-full p-2 rounded focus:outline-none focus:ring-2 focus:ring-green-400" />
          {errors.password && (<span className='text-red-500'>{errors.password.message}</span>)}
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

export default Login