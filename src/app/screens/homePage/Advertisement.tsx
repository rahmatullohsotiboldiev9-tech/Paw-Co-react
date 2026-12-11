import React from "react";

export default function Advertisement() {
    return (
        <div className="ads-restaurant-frame">
            <video
                className={"ads-video"}
                autoPlay={true}
                loop
                muted
                playsInline
                data-video-media=""
            >
                <source type="video/mp4" src="video/623670f4-ce8b-4083-8555-5dba8bc9b010.mp4" />
            </video>
        </div>
    );
}