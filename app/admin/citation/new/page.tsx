"use client";

import { Button } from '@/src/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/src/components/ui/card';
import { Input } from '@/src/components/ui/input';
import { Label } from '@radix-ui/react-label';
import { useFormStatus } from 'react-dom';
import { citationsAction } from './citations.action';

export default function Page() {

    const createCitation = async (e:FormData) =>{
    //   const rest = await fetch(`/api/citations`,{
    //     body : JSON.stringify({
    //         citation: e.get("citation"),
    //         autor: e.get("autor")
    //     }), 
    //     method: 'POST'
    //    })

    const rest = await citationsAction({
        text: String(e.get("citation")),
        author: String(e.get("autor"))
    });

    console.log(rest);

    if (rest.error){
        alert(rest.error);
    } 
}       
    

    return (
        <Card>
            <CardHeader>
                <CardTitle>Creation Citation </CardTitle>
            </CardHeader>
            <CardContent>
                <form 
                action={async (formDate) =>{
                  createCitation(formDate)
                }}
                className='flex flex-col gap-2'>
                    <Label  className='mb-3'>
                        Ciation
                        <Input type="text" name="citation" required />
                    </Label>
                    <Label  className='mb-3'>
                        Autor
                        <Input type="text" name="autor" required />
                    </Label>
                   <ButtonSubmit />
                </form>
            </CardContent>
        </Card>
    )
}

const ButtonSubmit = () =>{
    const {pending} = useFormStatus();
    return (
        <Button disabled={pending} type="submit">
        {pending ? "Loading..." : "Submit"}
        </Button>
    )
}
