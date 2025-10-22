import { buttonVariants } from '@/src/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/src/components/ui/card'
import { prisma } from '@/src/lib/prisma'
import Link from 'next/link'
import Deletecitationsbuttons from './citation/delete-citations-buttons'

export default async function page() {
  const citations = await prisma.user.findMany({
    orderBy: {
      createdAt: 'desc'
    }
  })

  return (
    <div>
      <Card className='p-4'>
        <CardHeader>
          <CardTitle>Welcome to my citation App !</CardTitle>
        </CardHeader>
        <CardContent className='flex flex-col gap-4'>
          {
            citations.map((citation) => (
              <Card className='flex  gap-4 p-4 shadow-lg' key={citation.id}>
                <div className='flex items-start  flex-col gap-2 flex-1'>
                  <p className='relative pl-4 italic text-lg text-gray-700 before:content-["“"] before:absolute before:top-4 before:text-2xl before:text-gray-500 before:-left-2 after:content-["”"] after:text-2xl after:text-gray-500'>
                    {citation.text}
                  </p>
                  <p className='text-sm text-gray-600'>
                    - {citation.autor}
                  </p>
                </div>
                <div className="flex flex-col gap-2">
                  <Deletecitationsbuttons id={citation.id} />
                  <Link href={`/admin/citation/${citation.id}`} className={buttonVariants({ size: "sm", variant: "outline" })} >
                    ✏
                  </Link>
                  <Link href={`/citation/${citation.id}`} className={buttonVariants({ size: "sm", variant: "outline" })} >
                    🔗
                  </Link>
                </div>
              </Card>
            ))
          }
          <Link href={`/admin/citation/new`} className={buttonVariants({ size: "lg", variant: "outline" })} >
            Create citation
          </Link>
        </CardContent>
      </Card>
    </div>
  )
}
