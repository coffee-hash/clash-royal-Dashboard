import express from 'express'

const app = express();

app.use(express.static("public"))

app.get("/api/player/:tag", async (req,res) =>{
    let player_id = req.params.tag;
    player_id = player_id.replace("#", "");

    const url = `https://api.clashroyale.com/v1/players/%23${player_id}`
    const token = "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzUxMiIsImtpZCI6IjI4YTMxOGY3LTAwMDAtYTFlYi03ZmExLTJjNzQzM2M2Y2NhNSJ9.eyJpc3MiOiJzdXBlcmNlbGwiLCJhdWQiOiJzdXBlcmNlbGw6Z2FtZWFwaSIsImp0aSI6IjFlYzNmNjEwLTQwZTktNDU2MS1iNTJiLTY5OGY3NzYyYmU0NiIsImlhdCI6MTc3ODUyMTA4NSwic3ViIjoiZGV2ZWxvcGVyL2I3NDVkNjdmLWUxNDgtOGJmNy0xYWYxLWJlNGM1NWUzYmFkMyIsInNjb3BlcyI6WyJyb3lhbGUiXSwibGltaXRzIjpbeyJ0aWVyIjoiZGV2ZWxvcGVyL3NpbHZlciIsInR5cGUiOiJ0aHJvdHRsaW5nIn0seyJjaWRycyI6WyIyMjMuMjM1LjEwMi4yMjkiXSwidHlwZSI6ImNsaWVudCJ9XX0.MrePfr8IRsaBrlvIduZWxDTowVMJU0EqrFLK_VXfkOhR7mIu09BcvnasHjkNWo_TYrzsu-lt-nZU5iR6bAgKuQ"
    const response = await fetch(url, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    const data = await response.json();

    if(data.status === "FAILED"){
        return res.status(404).json({
            status: "FAILED",
            message: "No Username Found",
        });
    }

    const totalBattle = data.battleCount;

    res.json({
        totalBattle: totalBattle
    });
});


app.listen(5000, ()=>{
    console.log("Server is Running");
})