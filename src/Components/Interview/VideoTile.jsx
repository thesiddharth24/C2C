

import { useState , useEffect ,  useRef } from "react";
import { CameraOffIcon } from "../../icons";


export default function VideoTile({label , imgSrc, cameraOff = false , isLive = false}){
  
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  useEffect(() => {
    if(isLive && !cameraOff){
      navigator.mediaDevices
        .getUserMedia({video : true , audio : true})
        .then((stream) => {
          streamRef.current = stream;
          if(videoRef.current){
            videoRef.current.srcObject = stream;
          }
        })
        .catch((err)=> {
          console.error("Camera access denied",err);
        })
    }else{
      //stop camera 
      if(streamRef.current){
        streamRef.current.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
      }

      if(videoRef.current){
        videoRef.current.srcObject = null;
      }


      
    }
    return () => {
        if(streamRef.current){
          streamRef.current.getTracks().forEach((track) => track.stop());
        }
    }
  },[isLive,cameraOff]);


  return (
    <div
      style={{
        width: "100%",           // ← ADD
        height: "100%",          // ← ADD
        position: "relative",
        borderRadius: 12,
        overflow: "hidden",
        background: "#1a2235",
        minHeight: 0,
      }}
    >
      {isLive && !cameraOff && (
        <video 
          ref={videoRef}
          autoPlay
          playsInline
          muted
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: "scaleX(-1)",
          }}
        />        
      )}

      {!isLive && !cameraOff && (
        <img src={imgSrc}
            alt={label}
            style={{width: "100%", height: "100%", objectFit: "cover" }}
        />
      )}

      {cameraOff && (
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#111827",
            color: "#4b5563",
            flexDirection: "column",
            gap: 8,
          }}
        >
          <CameraOffIcon />
          <span style={{ fontSize: 13 }}>Camera Off</span>
        </div>
      )}

    {!cameraOff && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(180deg, transparent 60%, rgba(0,0,0,0.5) 100%)",
            borderRadius: 12,
          }}
        />
      )}

<div
        style={{
          position: "absolute",
          top: 14,
          left: 14,
          background: "rgba(0,0,0,0.5)",
          backdropFilter: "blur(6px)",
          border: "1px solid rgba(255,255,255,0.08)",
          color: "#e5e7eb",
          fontSize: 12,
          fontWeight: 500,
          padding: "4px 10px",
          borderRadius: 6,
        }}
      >
        {label}
      </div>

    </div>
  )
}