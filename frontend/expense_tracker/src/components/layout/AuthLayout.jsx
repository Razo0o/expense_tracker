import React from 'react'
import img from '../../assets/images/img.png'
import img2 from '../../assets/images/img2.jpg'
import logo from '../../assets/logo.png'
import {LuTrendingUpDown} from 'react-icons/lu'


const AuthLayout = ({children})=> {
  return <div className='flex'>
    <div className=' w-screen h-screen md:w-[60vw] px-12 pt-8 pb-20'>
       <div className='flex items-center'>
        <img src={logo} className='w-20 bg-background border-[1.5px] border-primary  rounded-[20px] p-2  '/>
        <h2 className='text-xl font-semibold text-secondary ml-2'>Expense Tracker</h2>
        </div>
        {children}
    </div>

    <div className='hidden md:block w-[40vw] h-screen bg-background bg-auth-bg-img bg-cover bg-no-repeat bg-center overflow-hidden p-8 relative '>
        <div className='w-48 h-48 rounded-[40px] bg-accent absolute -top-7 -left-5' />
        <div className='w-48 h-56 rounded-[40px] border-[20px] border-primary absolute  top-[30%] -right-10' />
        <div className='w-48 h-48 rounded-[40px] bg-secondary absolute -bottom-7 -left-5' />
        <div className=' grid grid-cols-1 z-20'>
            {/* <StatsInfoCard
            icon={<LuTrendingUpDown/>}
            label="Track Your Income & Expenses"
            value="430,000"
            color="bg-primary"
            /> */}

        </div>
        <img src={img2} className='w-64 lg:w-[80%] absolute bottom-30 right-10 shadow-lg shadow-blue-400/15 rounded-2xl' />
    </div>
</div>;
  
}

export default AuthLayout;


const StatsInfoCard =({icon,label,value,color})=>{
    return <div className='flex gap-6 bg-w\ p-4 rounded-xl shadow-md shadow-purple-400/10 border border-gray-200/50 z-10 bg-background'>
        <div className={`w-12 h-12 flex items-center justify-center text-[26px] text-white ${color} rounded-full drop-shadow-xl`}>
            {icon}
        </div>
        <div>
            <h4 className='text-xs text-gray-500 mb-1'>{label}</h4>
            <span className='text-[20px]'>${value}</span>
        </div>

    </div>
};