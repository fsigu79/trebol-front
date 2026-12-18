import { describe, expect, it } from 'vitest';
import { safeExternalUrl, youtubeEmbedUrl, youtubePoster, youtubeVideoId } from './farm-page';

describe('safeExternalUrl', () => {
  it('acepta http(s)', () => {
    expect(safeExternalUrl('https://www.youtube.com/@trebolroses')).toBe('https://www.youtube.com/@trebolroses');
  });
  it('rechaza otros esquemas y textos que no son URL', () => {
    expect(safeExternalUrl('javascript:alert(1)')).toBeNull();
    expect(safeExternalUrl('#')).toBeNull();
  });
});

describe('youtubeVideoId', () => {
  it('lee el id de todos los tipos de enlace de video de YouTube', () => {
    expect(youtubeVideoId('https://www.youtube.com/watch?v=AHplyuSiSzg&pp=ygUMdHJlYm9sIHJvc2Vz')).toBe('AHplyuSiSzg');
    expect(youtubeVideoId(' https://youtu.be/jo05aeYsjc0?si=x ')).toBe('jo05aeYsjc0');
    expect(youtubeVideoId('https://m.youtube.com/shorts/1l_ZQEn8gmg')).toBe('1l_ZQEn8gmg');
    expect(youtubeVideoId('https://www.youtube.com/embed/1l_ZQEn8gmg')).toBe('1l_ZQEn8gmg');
  });
  it('devuelve null si no es un video de YouTube', () => {
    expect(youtubeVideoId('https://www.youtube.com/results?search_query=Trebol')).toBeNull();
    expect(youtubeVideoId('https://www.youtube.com/@trebolroses')).toBeNull();
    expect(youtubeVideoId('https://evil.com/watch?v=AHplyuSiSzg')).toBeNull();
    expect(youtubeVideoId('https://www.youtube.com/watch?v=x"onload=1')).toBeNull();
    expect(youtubeVideoId('javascript:alert(1)')).toBeNull();
  });
  it('arma la portada y el reproductor', () => {
    expect(youtubePoster('AHplyuSiSzg')).toBe('https://i.ytimg.com/vi/AHplyuSiSzg/hqdefault.jpg');
    expect(youtubeEmbedUrl('AHplyuSiSzg')).toBe('https://www.youtube-nocookie.com/embed/AHplyuSiSzg?autoplay=1&rel=0');
  });
});
