import clientPromise from "../../../lib/connectDb";
export async function POST(request) {
    const body=await  request.json();
    console.log(body);
    const client=await clientPromise;
    const db=client.db("bitlinks");
    const collection=db.collection("url");

    const doc=await collection.findOne({shortUrl:body.shortUrl});
    if(doc){
        return Response.json({ success:false,error:true, message: 'Url already exists' })
    }
    const result=await collection.insertOne({
        url:body.url,
        shortUrl:body.shortUrl

    });

    


    return Response.json({ success:true,error:false, message: 'Url has been successfully updated' })
}