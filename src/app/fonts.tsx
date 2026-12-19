import localFont from 'next/font/local';

export const amita = localFont({
  src: [
    {
      path: '../fonts/Amita/Amita-Regular.ttf',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../fonts/Amita/Amita-Bold.ttf',
      weight: '700',
      style: 'normal',
    },
  ],
});

export const amiko = localFont({
  src: [
    {
      path: '../fonts/Amiko/Amiko-Regular.ttf',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../fonts/Amiko/Amiko-Bold.ttf',
      weight: '700',
      style: 'normal',
    },
    {
      path: '../fonts/Amiko/Amiko-SemiBold.ttf',
      weight: '600',
      style: 'normal',
    },
  ],
});
