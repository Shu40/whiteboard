import React, { useEffect, useState } from 'react'
import { ZegoSuperBoardManager } from 'zego-superboard-web';
import {ZegoExpressEngine} from 'zego-express-engine-webrtc'
import Tools from './Tools'


function App() {
  const appID = 2136627331
  const server = "wss://webliveroom2136627331-api.coolzcloud.com/ws"
  const userID= "shubham"
  const roomID="5672"
  const userName="shubham"
  const [currentTool,setCurrentTool]=useState(null)

  const token = "04AAAAAGixcQUADORI+pg8o78RXbytNQCxm2N0Rz76OTfASFeYBJdL0EzXXY5vJY1TuWhQ7cMcoFPREznNfmaEQ67CCSuZsaw3Y4aeXpad6z1QtMKRlWMo87XDGSPW8M7RzHHWVDpAEBem9/j8QwLyueuVOTsZ1gungp42W/oMdvGJqu9UkNCVAbh4oMQgZmgIRP5B5XbRLfQPcY639IZ9Qb0G5jXrnUJXPpYrQRzc5myMpky41oKDxN/oM1NSoZm3OmnUAMSYbgwLAQ=="
  const zg = new ZegoExpressEngine(appID, server);
  const zegoSuperBoard = ZegoSuperBoardManager.getInstance();
  const initBoard=async ()=>{
    await zegoSuperBoard.init(zg, {
    parentDomID: 'parentDomID', // D of the parent container to be mounted to.
    appID, // The AppID you get.
    userID, // User-defined ID
    token // The Token you get that used for validating the user identity.
});

await zg.loginRoom(roomID, token, {userID, userName}, {userUpdate: true});
setCurrentTool(zegoSuperBoard.getToolType())
await zegoSuperBoard.createWhiteboardView({
    name: 'shubham world', 
    perPageWidth: 1600, 
    perPageHeight: 900, 
    pageCount:1
});
  }

  useEffect(()=>{
    if(zegoSuperBoard){
      initBoard()
    }

  },[zegoSuperBoard])
  return (
    <div className='h-[100vh] bg-black w-full'>
      <div id="parentDomID" className='w-full h-full'></div>
      <Tools curretTool={currentTool} onClick={(tool)=>{
        zegoSuperBoard.setToolType(tool.type)
        setCurrentTool(tool.type)
      }}/>
    </div>
  )
}

export default App
