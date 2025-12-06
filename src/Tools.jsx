import React from 'react'
import { BsFillPenFill } from "react-icons/bs";
import { LuMessageSquareText } from "react-icons/lu";
import { HiOutlineSlash } from "react-icons/hi2";
import { MdOutlineRectangle } from "react-icons/md";
import { IoEllipseOutline } from "react-icons/io5";
import { PiSelectionPlusLight } from "react-icons/pi";
import { BiSolidEraser } from "react-icons/bi";
import { GiLaserPrecision } from "react-icons/gi";
import { GiClick } from "react-icons/gi";
function Tools({curretTool,onClick}) {
    const tools = [
        {

            name:"pen",
            tool:BsFillPenFill,
            type:1

        },
        {

            name:"Text",
            tool:LuMessageSquareText,
            type:2

        },
        {

            name:"Line",
            tool:HiOutlineSlash,
            type:4

        },
        {

            name:"Rectangle",
            tool:MdOutlineRectangle,
            type:8

        },
        {

            name:"Ellipse",
            tool:IoEllipseOutline,
            type:16

        },
        {

            name:"Selector",
            tool:PiSelectionPlusLight,
            type:32

        },
        {

            name:"Eraser",
            tool:BiSolidEraser,
            type:64

        },
        {

            name:"Laser",
            tool:GiLaserPrecision,
            type:128

        },
        {

            name:"Click",
            tool:GiClick,
            type:256

        }
        
    ]
  return (
    <div className='w-[80px] h-[90vh] bg-white rounded-3xl shadow-xl absolute top-5 left-5 flex flex-col items-center py-6 gap-4 z-[100]'>
        {tools.map((tool, index)=>{
            const isSelected=curretTool === tool.type
            return <div className={`p-3 rounded-xl cursor-pointer transition-all duration-200 ease-in-out group shadow-xl shadow-gray-300
            ${isSelected?"bg-blue-100":"hover:bg-gray-100"}
            `} key={index} onClick={()=>onClick(tool)}> 
                <tool.tool className={`w-6 h-6 transition-colors duration-200 
                    ${isSelected?"text-blue-600":"text-gray-600"} group-hover:text-blue-600`}/>
            </div>
       })}
     
      
    </div>
  )
}

export default Tools
