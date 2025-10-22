import { Card, CardHeader, CardTitle } from "@/src/components/ui/card";
import { prisma } from "@/src/lib/prisma";
import CiationForm from "../citation-form";

export async function generateStaticParams() {
  const citations = await prisma.user.findMany({
    select: { id: true },
  });

  return citations.map((citation) => ({
    citationId: citation.id.toString(),
  }));
}


export default async function Page(props:{
    params:Promise<{
        citationId:string;
    }>;
    searchParams:Promise<Record<string, string | string[]>>;
}) {
    const { citationId } = await props.params;
    const  searchPrame = await props.searchParams;
    console.log(searchPrame);

    const ciation = await prisma.user.findFirst({
      where: {
        id: Number(citationId),
      }
    })

    if(!ciation){
      return (
        <Card>
          <CardHeader>
            <CardTitle>
              Citation id {citationId} not found !
            </CardTitle>
          </CardHeader>
        </Card>
      )
    }
    
  return (
    // card

    <CiationForm citation={ciation} />
  )
}
