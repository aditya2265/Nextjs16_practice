export default async function ProductDetails({
    params
}:{
params: Promise<{ProductId:string}>;
}) {
    const productId = (await params).productId;
    return (<h1>Details about product {productId}</h1>)
}