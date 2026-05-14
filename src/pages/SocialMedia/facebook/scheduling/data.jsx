export const getVideoFPS = async (video) => {
  return new Promise((resolve) => {
    if (!("requestVideoFrameCallback" in video)) {
      resolve(30); // fallback FPS
      return;
    }

    let lastTimestamp = null;
    let frameCount = 0;

    const callback = (now, metadata) => {
      if (lastTimestamp !== null) {
        frameCount++;
        const elapsed = (metadata.presentationTime - lastTimestamp) / 1000;
        if (elapsed >= 1) { // measure for 1 second
          const fps = frameCount / elapsed;
          resolve(fps);
          return;
        }
      } else {
        lastTimestamp = metadata.presentationTime;
      }
      video.requestVideoFrameCallback(callback);
    };

    video.requestVideoFrameCallback(callback);
  });
};