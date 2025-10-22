"use client";

import { Button } from "@/src/components/ui/button";
import { useState } from "react"
import { deleteCitation } from "./new/citations.action";
import { useRouter } from "next/navigation";


export default function Deletecitationsbuttons(props:{
    id:number 
}) {
    const [confirmation, setConfirmation] = useState(false);

    const router = useRouter();

    const onDelete = async() =>{
      const rest = await  deleteCitation(props.id);
      if(rest.message){
        router.refresh();
      }
    }

  return (
    <Button 
    size="sm"
      onClick={() => {
        if (confirmation){
            onDelete();
        }else{
            setConfirmation(true);
        }
      }
      }
      variant={confirmation ? "destructive" : "outline"} >
      ❌
    </Button>
  )
}
