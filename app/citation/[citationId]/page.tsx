import { Card } from "@/src/components/ui/card";
import { prisma } from "@/src/lib/prisma";


export async function generateStaticParams() {
    const citations = await prisma.user.findMany({
      select: { id: true },
    });
  
    return citations.map((citation) => ({
      citationId: citation.id.toString(),
    }));
  }
export default async function Page(props: {
    params: Promise<{
        citationId: string;
    }>;
    searchParams: Promise<Record<string, string | string[]>>;
}) {
    const { citationId } = await props.params;
    const searchPrame = await props.searchParams;
    console.log(searchPrame);

    const citation = await prisma.user.findFirst({
        where: {
            id: Number(citationId),
        }
    })
    return (
        <div className="min-h-full flex items-center justify-center">
            <Card className='flex max-w-sm m-auto gap-4 p-4 shadow-lg' key={citation.id}>
                <div className='flex items-start  flex-col gap-2 flex-1'>
                    <p className='relative pl-4 italic text-lg text-gray-700 before:content-["“"] before:absolute before:top-4 before:text-2xl before:text-gray-500 before:-left-2 after:content-["”"] after:text-2xl after:text-gray-500'>
                        {citation.text}
                    </p>
                    <p className='text-sm text-gray-600'>
                        - {citation.autor}
                    </p>
                </div>
            </Card>
        </div>
    )
}
