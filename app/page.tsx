import { getServerSession } from "next-auth";
import { authOptions } from "./api/auth/[...nextauth]/route";
import {Signinbutton,Signupbutton,Increament} from "./signin/page";
import axios from "axios";
import { PrismaClient } from "@prisma/client";
import Link from "next/link";
const prisma=new PrismaClient();


export default async function Home() {
  const serve1 = await getServerSession(authOptions);

  console.log("🟢 Server session in page.tsx:", serve1);
  let {data:data1}=await axios.get("https://jsonplaceholder.typicode.com/todos/");//take the property called data from the object, and store it in a new variable named data1
   let a:number=10
  


  return (
    <div>
      <h1>Server Session</h1>
      <pre>{JSON.stringify(serve1?.user?.name)}</pre>
      <pre>{JSON.stringify(serve1?.user?.email)}</pre>
      <pre>{JSON.stringify(serve1?.user?.image)}</pre>
      <pre>{JSON.stringify(serve1?.user?.expiresdate)}</pre>
      <div className="flex flex-col gap-2">
        {data1.slice(0, 10).map((mov: any) => (
          <h2 key={mov.id}>{mov.title}</h2>
        ))}
      </div>
      
      <Increament pre={a}/>
      <p>{a}</p>

      <Signinbutton />
      <Signupbutton/>
    </div>
  );
}
