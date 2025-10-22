"use client";

import { Button } from '@/src/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/src/components/ui/card';
import { Input } from '@/src/components/ui/input';
import { Label } from '@radix-ui/react-label';
import { useFormStatus } from 'react-dom';
import { citationsAction, modifyCitation } from './new/citations.action';
import { User } from '@/generated/prisma';


export default function CiationForm(props:{
    citation: User
}) {

    const submit = async (e:FormData) =>{
    let error : null | string = null;
    if(props.citation){
        const rest = await modifyCitation(props.citation.id,{
            text: String(e.get("citation")),
            author: String(e.get("autor"))
        });
        console.log(rest);
        error = rest.error;
    }else{
        const rest = await citationsAction({
            text: String(e.get("citation")),
            author: String(e.get("autor"))
        });
        console.log(rest);
        error = rest.error;
    }


    if (error){
        alert(error);
    } 
}       
    

    return (
        <Card>
            <CardHeader>
                <CardTitle>{props.citation? "Update" : "create"} Citation </CardTitle>
            </CardHeader>
            <CardContent>
                <form 
                action={async (formDate) =>{
                  submit(formDate)
                }}
                className='flex flex-col gap-2'>
                    <Label  className='mb-3'>
                        Ciation
                        <Input type="text" name="citation" defaultValue={props.citation.text}  />
                    </Label>
                    <Label  className='mb-3'>
                        Autor
                        <Input type="text" name="autor" defaultValue={props.citation.autor} />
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
