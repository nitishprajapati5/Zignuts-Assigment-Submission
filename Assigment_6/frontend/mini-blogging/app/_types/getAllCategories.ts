type TgetAllCategories = {
    messsage:string,
    data:Data[] | []
}

type Data = {
    id:string,
    categoryName:string,
}

export default TgetAllCategories;