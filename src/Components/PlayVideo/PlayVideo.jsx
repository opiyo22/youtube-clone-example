import "./PlayVideo.css";
import video1 from "../../assets/video.mp4";
import like from "../../assets/like.png";
import dislike from "../../assets/dislike.png";
import share from "../../assets/share.png";
import save from "../../assets/save.png";
import jack from "../../assets/jack.png";
import user_profile from "../../assets/user_profile.jpg";
import { useState } from "react";
const PlayVideo = ({ videoId }) => {
  const [apiData, setApiData] = useState(null);

  const fetchVideoData = async () => {
    // Fetching Videos Data
    const videoDetails_url = "https://youtu.be/lpx2zFkapIk";
    await fetch(videoDetails_url)
      .then((response) => response.json())
      .then((data) => setApiData(data.items[0]));
  };

  return (
    <div className="play-video">
      {/* <video src={video1} controls autoPlay muted></video> */}
      <iframe
        src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
        frameborder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerpolicy="strict-origin-when-cross-origin"
        allowfullscreen
      ></iframe>
      <h3>Best Youtube Chnnel to Learn Web Development</h3>
      <div className="play-video-info">
        <p>1525 Views &bull; 2 days ago</p>
        <div>
          <span>
            <img src={like} alt="like" />
            125
          </span>
          <span>
            <img src={dislike} alt="dislike" />
            125
          </span>
          <span>
            <img src={share} alt="share" />
            125
          </span>
          <span>
            <img src={save} alt="share" />
            Save
          </span>
        </div>
      </div>
      <hr />
      <div className="publisher">
        <img src={jack} alt="" />
        <div>
          <p>BillyCodes</p>
          <span>1M Subscribers</span>
        </div>
        <button>Subscribe</button>
        <div className="vid-description">
          <p>Channel that makes learning Easy</p>
          <p>Subscribe to watch More Tutorials</p>
          <hr />
          <h4>130 Comments</h4>
          <div className="comment">
            <img src={user_profile} alt="" />
            <div>
              <h3>
                Jack Nicholson <span>1 day ago</span>
              </h3>
              <p>
                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Nihil
                reiciendis ipsam, omnis repellat, fugit placeat eius maxime ea
                eaque dolorem autem aut quam atque sapiente ratione commodi,
                expedita fugiat quaerat?
              </p>
              <div className="comment-action">
                <img src={like} alt="" />
                <span>244</span>
                <img src={dislike} alt="" />
              </div>
            </div>
          </div>
          <div className="comment">
            <img src={user_profile} alt="" />
            <div>
              <h3>
                Jack Nicholson <span>1 day ago</span>
              </h3>
              <p>
                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Nihil
                reiciendis ipsam, omnis repellat, fugit placeat eius maxime ea
                eaque dolorem autem aut quam atque sapiente ratione commodi,
                expedita fugiat quaerat?
              </p>
              <div className="comment-action">
                <img src={like} alt="" />
                <span>244</span>
                <img src={dislike} alt="" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlayVideo;
