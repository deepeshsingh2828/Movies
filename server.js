
const express = require("express");
const fetch = require("node-fetch");

const app = express();
app.use(express.static("public"));

const API_KEY = "thewdb";

function analyzeSentiment(plot){
  if(!plot){
    return {summary:"No reviews available", sentiment:"mixed"};
  }

  if(plot.toLowerCase().includes("fight") || plot.toLowerCase().includes("war")){
    return {
      summary:"Audience feels the movie is intense and action packed.",
      sentiment:"mixed"
    };
  }

  return {
    summary:"Audience reactions are generally positive and engaging.",
    sentiment:"positive"
  };
}

const fallbackMovie = {
  Title: "The Matrix",
  Year: "1999",
  imdbRating: "8.7",
  Actors: "Keanu Reeves, Laurence Fishburne, Carrie‑Anne Moss",
  Plot: "A hacker discovers reality is a simulation and joins a rebellion.",
  Poster: "https://m.media-amazon.com/images/I/51EG732BV3L.jpg"
};

app.get("/api/movie/:id", async (req,res)=>{

  const id=req.params.id;

  try{

    const response = await fetch(`https://www.omdbapi.com/?i=${id}&apikey=${API_KEY}`);
    const data = await response.json();

    if(data && data.Response !== "False"){
      const sentiment = analyzeSentiment(data.Plot);
      return res.json({movie:data, sentiment});
    }

    const sentiment = analyzeSentiment(fallbackMovie.Plot);
    res.json({movie:fallbackMovie, sentiment});

  }catch(e){

    const sentiment = analyzeSentiment(fallbackMovie.Plot);
    res.json({movie:fallbackMovie, sentiment});

  }

});

app.listen(5000, ()=>{
 console.log("Server running on http://localhost:5000");
});
