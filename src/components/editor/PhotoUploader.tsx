import { ChangeEvent, useState } from 'react';
import { RefreshCw, Trash2, Upload } from 'lucide-react';
import { ChristmasCard, PhotoShape } from '../../types/card';
import { processUploadedImage } from '../../utils/sanitizers';

interface PhotoUploaderProps {
  card: ChristmasCard;
  onUpdate: (patch: Partial<ChristmasCard>) => void;
  onNotify: (message: string, kind?: 'success' | 'error') => void;
}

const PHOTO_SHAPES: { id: PhotoShape; label: string }[] = [
  { id: 'arch', label: 'Arch' },
  { id: 'rounded', label: 'Rounded' },
  { id: 'rect', label: 'Classic' },
  { id: 'circle', label: 'Circle' },
];

export function PhotoUploader({ card, onUpdate, onNotify }: PhotoUploaderProps) {
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorMsg(null);
    setLoading(true);
    try {
      const dataUrl = await processUploadedImage(file, 1400, 0.88);
      onUpdate({ photo: dataUrl });
      onNotify('Photograph added to your card.');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unable to process image.';
      setErrorMsg(message);
      onNotify(message, 'error');
    } finally {
      setLoading(false);
      e.target.value = '';
    }
  };

  const handleRemove = () => {
    onUpdate({ photo: undefined, photoZoom: 1, photoPosX: 50, photoPosY: 35 });
    setErrorMsg(null);
    onNotify('Photo removed from card.');
  };

  return (
    <div className="editor-panel-stack">
      <div className="editor-field">
        <span className="editor-label">Card Photograph</span>
        {!card.photo ? (
          <label className="upload-dropzone">
            <Upload size={20} />
            <span>{loading ? 'Optimizing photograph...' : 'Upload Family or Holiday Photo'}</span>
            <small>JPG, PNG, WebP or GIF up to 12 MB</small>
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp,image/gif"
              onChange={handleFileChange}
              disabled={loading}
              hidden
            />
          </label>
        ) : (
          <div className="photo-uploaded-card">
            <img src={card.photo} alt="Current uploaded card preview" className="photo-mini-thumb" />
            <div className="photo-uploaded-actions">
              <label className="btn-outline-studio" style={{ cursor: 'pointer' }}>
                <RefreshCw size={14} />
                <span>{loading ? 'Updating...' : 'Replace'}</span>
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp,image/gif"
                  onChange={handleFileChange}
                  disabled={loading}
                  hidden
                />
              </label>
              <button
                type="button"
                className="btn-danger-outline"
                onClick={handleRemove}
              >
                <Trash2 size={14} />
                <span>Remove</span>
              </button>
            </div>
          </div>
        )}
        {errorMsg && <p className="field-error">{errorMsg}</p>}
      </div>

      <div className="editor-field">
        <span className="editor-label">Photo Frame Shape</span>
        <div className="segmented-control">
          {PHOTO_SHAPES.map((shape) => (
            <button
              key={shape.id}
              type="button"
              className={`seg-btn ${card.photoShape === shape.id ? 'is-active' : ''}`}
              onClick={() => onUpdate({ photoShape: shape.id })}
            >
              {shape.label}
            </button>
          ))}
        </div>
      </div>

      <div className="editor-field">
        <div className="slider-head">
          <label htmlFor="photo-zoom">Crop &amp; Zoom</label>
          <span>{Math.round(card.photoZoom * 100)}%</span>
        </div>
        <input
          id="photo-zoom"
          type="range"
          min={1}
          max={2.2}
          step={0.05}
          value={card.photoZoom}
          disabled={!card.photo}
          onChange={(e) => onUpdate({ photoZoom: Number(e.target.value) })}
        />
      </div>

      <div className="editor-two-col">
        <div className="editor-field">
          <div className="slider-head">
            <label htmlFor="photo-x">Horizontal Focus</label>
            <span>{card.photoPosX}%</span>
          </div>
          <input
            id="photo-x"
            type="range"
            min={0}
            max={100}
            step={1}
            value={card.photoPosX}
            disabled={!card.photo}
            onChange={(e) => onUpdate({ photoPosX: Number(e.target.value) })}
          />
        </div>

        <div className="editor-field">
          <div className="slider-head">
            <label htmlFor="photo-y">Vertical Focus</label>
            <span>{card.photoPosY}%</span>
          </div>
          <input
            id="photo-y"
            type="range"
            min={0}
            max={100}
            step={1}
            value={card.photoPosY}
            disabled={!card.photo}
            onChange={(e) => onUpdate({ photoPosY: Number(e.target.value) })}
          />
        </div>
      </div>
    </div>
  );
}
