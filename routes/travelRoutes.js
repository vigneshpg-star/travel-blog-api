const express=require('express');

// ---------- In-memory "database" ----------
let posts = [
  {
    id: 1,
    title: "Backwaters of Kerala: A Houseboat Diary",
    content: "Drifting through Alleppey's canals at sunrise, with fresh appam and stew on board.",
    author: "Anita",
    destination: "Kerala, India",
    tags: ["backwaters", "houseboat", "india"],
  
  },
  {
    id: 2,
    title: "Three Days in Kyoto",
    content: "Temples, matcha and quiet streets in Gion. Here is how to plan a short trip.",
    author: "Ravi",
    destination: "Kyoto, Japan",
    tags: ["japan", "temples", "citytrip"],
    
  },
];


// ---------- Routes ----------

module.exports = (app) => {

// GET all posts, with search via query parameters


//   GET /api/posts?tag=japan&author=ravi

app.get("/api/posts", (req, res) => {

        const { tag, author } = req.query;

        let result = posts;

        if (tag) {
            result = result.filter((item) =>
                item.tags.includes(tag.toLowerCase())
            );
        }

        if (author) {
            result = result.filter((item) =>
                item.author.toLowerCase() === author.toLowerCase()
            );
        }

        res.send(result);
    });



// GET one post
app.get("/api/posts/:id", (req, res) => {
const id=req.params.id;
const result = posts.find((item) => item.id == id);
res.send(result);
});


//post 
app.post("/api/posts", (req, res) => {

    const addedData = req.body;

    posts.push(addedData);

    res.send(posts);

});

// PUT update a post
app.put("/api/posts/:id", (req, res) => {

    const id = req.params.id;
    const data_update = req.body;

    const index = posts.findIndex((item) => item.id == id);

    if (index !== -1) {
        posts.splice(index, 1, data_update);
        res.send(posts);
    }
    else {
        res.send("No Updation!!!");
    }
});
// DELETE a post


app.delete("/api/posts/:id", (req, res) => {

    const id = req.params.id;

    const index = posts.findIndex((item) => item.id == id);

    if (index !== -1) {
        posts.splice(index, 1);
        res.send(posts);
    }
    else {
        res.send("No deletion!!!");
    }
});

}
