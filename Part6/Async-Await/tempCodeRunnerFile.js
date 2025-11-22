function fetchPostData(){
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Post Data Fetched");
        }, 2000);
    })
}

function fetchCommentData(){
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Comment Data Fetched");
        }, 2000);
    })
}

async function fetchData(){
    console.log("Fetching Data")

    try{
        const postData1 = await fetchPostData();
        console.log("Post Data: ", postData1);
        const commentData1 = await fetchCommentData();
        console.log("Comment Data: ", commentData1);

        console.log("Fetch Complete")
    }

    catch(error){
        console.log("Error occured while fetching data ", error)
    }
    
}