'use client';

import { ChangeEvent, FormEvent, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import { GENERIC_IMAGES, INDUSTRIES, INDUSTRY_IMAGES, isUsableImageUrl, type DemoImage } from './demo-images';

type GeneratedPost = { Caption: string; Keywords: string };

const TONES = ['Signature', 'Friendly', 'Storytelling', 'Professional', 'Driven'];

const STARTER_INDUSTRY = 'Food & Beverage';
const STARTER_IMAGES: DemoImage[] = INDUSTRY_IMAGES[STARTER_INDUSTRY] ?? GENERIC_IMAGES;

export default function DemoTool() {
  const [industry, setIndustry] = useState(STARTER_INDUSTRY);
  const latestIndustry = useRef(STARTER_INDUSTRY);
  const [tone, setTone] = useState('Friendly');
  const [message, setMessage] = useState('We have new openings this week. Book early to get your spot.');
  const [images, setImages] = useState(STARTER_IMAGES);
  const [imageUrl, setImageUrl] = useState(STARTER_IMAGES[0].regularUrl);
  const [previewUrl, setPreviewUrl] = useState(STARTER_IMAGES[0].thumbUrl);
  const [isLoadingImages, setIsLoadingImages] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<GeneratedPost | null>(null);
  const [error, setError] = useState('');
  const [email, setEmail] = useState('');
  const [deliveryMessage, setDeliveryMessage] = useState('');

  const keywords = useMemo(() => result?.Keywords.split('-').map((item) => item.trim()).filter(Boolean) ?? [], [result]);

  async function changeIndustry(next: string) {
    setIndustry(next);
    latestIndustry.current = next;
    setIsLoadingImages(true);
    setError('');
    try {
      const response = await fetch('/api/demo/images', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ industry: next }),
      });
      if (!response.ok) throw new Error('We could not refresh the photos just now.');
      const data = await response.json() as { images?: unknown };
      // A slower reply for an industry the visitor already left is ignored.
      if (latestIndustry.current !== next) return;
      const usable = (Array.isArray(data.images) ? data.images as DemoImage[] : [])
        .filter((image) => isUsableImageUrl(image?.thumbUrl) && isUsableImageUrl(image?.regularUrl));
      if (usable.length) {
        const nextImages = usable.slice(0, 4);
        setImages(nextImages);
        setImageUrl(nextImages[0].regularUrl);
        setPreviewUrl(nextImages[0].thumbUrl);
      }
    } catch (err) {
      if (latestIndustry.current === next) setError(err instanceof Error ? err.message : 'Please try again.');
    } finally { if (latestIndustry.current === next) setIsLoadingImages(false); }
  }

  async function uploadImage(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    const localPreview = URL.createObjectURL(file);
    const previous = { imageUrl, previewUrl };
    setPreviewUrl(localPreview);
    setIsUploading(true);
    setError('');
    const form = new FormData();
    form.append('file', file);
    try {
      const response = await fetch('/api/demo/upload', { method: 'POST', body: form });
      if (!response.ok) throw new Error('Your photo could not be uploaded. Please try another.');
      const data = await response.json() as { fileUrl: string };
      setImageUrl(data.fileUrl);
    } catch (err) {
      // Keep the photo that was selected before; the browser-only preview URL
      // can't be used to make the post.
      setImageUrl(previous.imageUrl);
      setPreviewUrl(previous.previewUrl);
      URL.revokeObjectURL(localPreview);
      setError(err instanceof Error ? err.message : 'Please try again.');
    } finally { setIsUploading(false); }
  }

  async function generate(event: FormEvent) {
    event.preventDefault();
    if (!message.trim()) { setError('Add a few words so we know what you want to share.'); return; }
    setIsGenerating(true); setError(''); setDeliveryMessage('');
    try {
      const response = await fetch('/api/demo/generate', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ industry, tone, message, imageUrl }),
      });
      if (!response.ok) {
        const data = await response.json().catch(() => null) as { message?: unknown } | null;
        throw new Error(response.status === 400 && typeof data?.message === 'string' ? data.message : 'We could not make your post just now. Please try again.');
      }
      setResult(await response.json() as GeneratedPost);
    } catch (err) { setError(err instanceof Error ? err.message : 'Please try again.'); }
    finally { setIsGenerating(false); }
  }

  async function deliver() {
    if (!result || !/^\S+@\S+\.\S+$/.test(email)) { setError('Enter a valid email address first.'); return; }
    setError(''); setDeliveryMessage('Sending…');
    try {
      const response = await fetch('/api/demo/deliver', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ industry, tone, message, imageUrl, caption: result.Caption, email }),
      });
      const data = await response.json() as { Result?: string; message?: string };
      if (!response.ok) throw new Error(data.message || 'We could not send that email.');
      setDeliveryMessage(data.Result || 'Your post is on its way.');
    } catch (err) { setDeliveryMessage(''); setError(err instanceof Error ? err.message : 'Please try again.'); }
  }

  return (
    <div className="demo-card">
      <form className="demo-form" onSubmit={generate}>
        <div className="demo-field-row">
          <label>My business is
            <select value={industry} onChange={(event) => void changeIndustry(event.target.value)}>
              {INDUSTRIES.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
          <fieldset><legend>Make it sound</legend><div className="tone-choices">
            {TONES.map((item) => <label key={item}><input type="radio" name="tone" checked={tone === item} onChange={() => setTone(item)} /><span>{item}</span></label>)}
          </div></fieldset>
        </div>

        <label className="message-field">What would you like people to know?
          <textarea value={message} onChange={(event) => setMessage(event.target.value)} maxLength={300} placeholder="A new product, today’s special, a quick update…" />
          <small>A sentence, a few words, or whatever you have.</small>
        </label>

        <div className="image-picker">
          <div className="image-picker-heading"><div><strong>Choose a photo</strong><small>{isLoadingImages ? 'Finding a few good options…' : <>Use one of these or add your own.<br/>AI generation is available only inside the live application.</>}</small></div>
            <div className="image-actions">
              <button className="upload-button ai-image-button" type="button">+ Generate with AI</button>
              <label className="upload-button">{isUploading ? 'Uploading…' : '+ Add my photo'}<input type="file" accept="image/jpeg,image/png,image/webp" onChange={uploadImage} disabled={isUploading} /></label>
            </div>
          </div>
          <div className={`image-options ${isLoadingImages ? 'is-loading' : ''}`}>
            {images.map((image) => <label key={image.regularUrl} className={imageUrl === image.regularUrl ? 'selected' : ''}>
              <input type="radio" name="image" checked={imageUrl === image.regularUrl} onChange={() => { setImageUrl(image.regularUrl); setPreviewUrl(image.thumbUrl); }} />
              <Image src={image.thumbUrl} alt={image.alt || 'Suggested post image'} width={220} height={164} unoptimized />
              <span>✓</span>
            </label>)}
          </div>
        </div>

        {error && <p className="demo-error" role="alert">{error}</p>}
        <button className="button generate-button" type="submit" disabled={isGenerating || isUploading}>
          {isGenerating ? 'Making your post…' : 'Show me my post'} <span aria-hidden="true">→</span>
        </button>
      </form>

      <aside className={`demo-result ${result ? 'has-result' : ''}`} aria-live="polite">
        {!result ? <div className="result-placeholder">
          <div className="placeholder-orbit">One less thing<br/><strong>on your list.</strong></div>
          <span className="result-spark">✦</span><h3>Your post will<br/>appear right here.</h3><p>Polished, on-brand, and ready to share.</p>
        </div> : <>
          <div className="result-celebration"><span>✓</span><div><strong>That’s one post off your plate.</strong><small>Here’s what HiVaulted made for you.</small></div></div>
          <article className="generated-post">
            <Image src={previewUrl} alt="Selected post visual" width={700} height={510} unoptimized />
            <div className="generated-copy"><p>{result.Caption}</p><div className="keyword-list">{keywords.map((word) => <span key={word}>#{word.replace(/^#/, '').replace(/\s+/g, '')}</span>)}</div></div>
          </article>
          <div className="send-result"><label>Send this post to my email<input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@yourbusiness.com" /></label><button type="button" onClick={() => void deliver()}>Send it</button></div>
          {deliveryMessage && <p className="delivery-message">✓ {deliveryMessage}</p>}
          <button className="reset-button" type="button" onClick={() => { setResult(null); setDeliveryMessage(''); setError(''); }}>Make another post</button>
        </>}
      </aside>
    </div>
  );
}
