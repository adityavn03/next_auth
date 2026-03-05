"use client"
import { signIn,signOut } from "next-auth/react"
import { useState } from "react"

export  function  Signinbutton(){
    return(
        <div className="flex w-2.5 justify-center caret-amber-50">
           <button onClick={()=>signIn()} >login</button>
           <button onClick={()=>{return signIn()}}>SIgnup</button>
        </div>
    )
}
//it is for the example of the how to export two component in the single page
export  function Signupbutton(){
    return(
        <div>
            <button onClick={()=>{return signIn()}}>SIgnup</button>
            <button onClick={()=> signOut()}>signOut</button>
        </div>
    )
}
//need to implement the dynamic db change to update the count value in the server side also.
export function Increament({pre}:{pre:number}){
    const [count,setcount]=useState(pre)
    console.log(pre)
    return(
        <div>
            <button onClick={()=>setcount((pre)=>pre+1)} >increament button</button>
            {count}
        
        </div>
    )
}