import { useState } from "react";
import "./App.css";


function App() {
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [buttonText, setButtonText] = useState("");
  const [rating, setRating] = useState(0);
  const [thankYouTitle, setThankYouTitle] = useState("");
const [submitted, setSubmitted] = useState(false);
const [activeTab, setActiveTab] = useState("content");
const [bgColor, setBgColor] = useState("#750808");
const [titleColor, setTitleColor] = useState("#000000");
const [subtitleColor, setSubtitleColor] = useState("#000000");
const [buttonColor, setButtonColor] = useState("#4CAF50");
const [borderRadius, setBorderRadius] = useState(10);
const [titleSize, setTitleSize] = useState(24);
const [showComment, setShowComment] = useState(false);
const [image, setImage] = useState(null);
  return (
    <>
      <h1>CSAT Campaign Builder</h1>

      <div className="container">

        <div className="left-panel">
          <h2>Content Panel</h2>
          <div>
  <button onClick={() => setActiveTab("content")}>
    content
    
  </button>

  <button onClick={() => setActiveTab("styling")}>
    Styling
  </button>
</div>

<br />
{activeTab === "content" && (
  <>
<input
  type="text"
  placeholder="Enter Title"
  value={title}
  onChange={(e) => setTitle(e.target.value)}
/>
<br /><br />

<input
  type="text"
  placeholder="Enter Subtitle"
  value={subtitle}
  onChange={(e) => setSubtitle(e.target.value)}
/>
<br /><br />

<input
  type="text"
  placeholder="Enter Button Text"
  value={buttonText}
  onChange={(e) => setButtonText(e.target.value)}
/>
 <br /><br />
<input
  type="text"
  placeholder="Thank You Title"
  value={thankYouTitle}
  onChange={(e) => setThankYouTitle(e.target.value)}
/>
<br /><br />

<label>
  <input
    type="checkbox"
    checked={showComment}
    onChange={(e) => setShowComment(e.target.checked)}
  />
  Enable Additional Comment
</label>
<br /><br />

<label>Upload Thank You Image</label>

<br /><br />

<input
  type="file"
  onChange={(e) =>
    setImage(
      URL.createObjectURL(e.target.files[0])
    )
  }
/>
</>
)}
</div>
{activeTab === "styling" && (
  <>
    <h3>Styling Page</h3>

    <label>Background Color</label>

    <br /><br />

    <input
      type="color"
      value={bgColor}
      onChange={(e) => setBgColor(e.target.value)}
    />

    <br /><br />

    <label>Title Color</label>

    <br /><br />

    <input
      type="color"
      value={titleColor}
      onChange={(e) => setTitleColor(e.target.value)}
    />
    <br /><br />

<label>Subtitle Color</label>

<br /><br />

<input
  type="color"
  value={subtitleColor}
  onChange={(e) => setSubtitleColor(e.target.value)}
/>
<br /><br />

<label>Button Color</label>

<br /><br />

<input
  type="color"
  value={buttonColor}
  onChange={(e) => setButtonColor(e.target.value)}
/>
<label>Border Radius</label>

<input
  type="range"
  min="0"
  max="50"
  value={borderRadius}
  onChange={(e) => setBorderRadius(e.target.value)}
/>
<label>Title Size</label>

<input
  type="range"
  min="16"
  max="40"
  value={titleSize}
  onChange={(e) => setTitleSize(e.target.value)}
/>
  </>
)}

                <div className="right-panel">
    <div
  className="mobile"
  style={{
    backgroundColor: bgColor,
    borderRadius: `${borderRadius}px`
  }}
>
                  {submitted ? (
  <>
     <h2>{thankYouTitle}</h2>

  {image && (
    <img
      src={image}
      alt="Thank You"
      width="120"
    />
  )}
    <p>Your Rating: {rating}/5</p>
    {showComment && (
  <textarea
    placeholder="Write your comments..."
  />
)}
  </>
) : (
  <>
    <h3
  style={{
    color: titleColor,
    fontSize: `${titleSize}px`
  }}
>
  {title}
</h3>
              <p style={{ color: subtitleColor }}>
  {subtitle}
</p>

                <div>
                  <span onClick={() => setRating(1)}>
  {rating >= 1 ? "⭐" : "☆"}
</span>

<span onClick={() => setRating(2)}>
  {rating >= 2 ? "⭐" : "☆"}
</span>

<span onClick={() => setRating(3)}>
  {rating >= 3 ? "⭐" : "☆"}
</span>

<span onClick={() => setRating(4)}>
  {rating >= 4 ? "⭐" : "☆"}
</span>

<span onClick={() => setRating(5)}>
  {rating >= 5 ? "⭐" : "☆"}
</span>
                </div>

                <p>Selected Rating: {rating}</p>

              <button
  onClick={() => setSubmitted(true)}
  style={{ backgroundColor: buttonColor }}
>
  {buttonText}
</button>
              </>
            )}

          </div>
        </div>

      </div>   {/* container close */}
    </>
  );
}

export default App;