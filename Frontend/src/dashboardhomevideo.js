import React from 'react';
import PersistentDrawerLeft from './customerdashboard';

const HomeComponentVideo = () => {
  return (
    <>
      <PersistentDrawerLeft />
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: 'white',
          overflow: 'hidden',
          paddingTop: '80px', 
        }}
      >
        <video
          autoPlay
          loop
          muted
          style={{
            maxWidth: '100%',
            maxHeight: '100%',
            width: '100%',
            height: '100%',
            objectFit: 'contain',
          }}
        >
          <source src="https://www.nivabupa.com/ethinos-home-page/videos/new_homepage_video.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>
    </>
  );
};

export default HomeComponentVideo;
