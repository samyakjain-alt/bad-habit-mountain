// Change FEEDBACK_MODE to 'mailto' or 'tally' depending on your setup
// For Tally: replace TALLY_FORM_URL with your form URL from tally.so
const FEEDBACK_MODE = 'mailto'
const TALLY_FORM_URL = 'https://tally.so/r/YOUR_FORM_ID'
const MAILTO_LINK = 'mailto:feedback@badhabitmountain.app?subject=App Suggestion&body=Hey! My suggestion for Bad Habit Mountain:'

export default function SuggestionBox() {
  return (
    <section className="suggestion-box">
      <div className="suggestion-inner">
        <span className="suggestion-icon">💬</span>
        <div className="suggestion-text">
          <p className="suggestion-title">Got an idea to make this better?</p>
          <p className="suggestion-sub">No coding needed — just drop a note</p>
        </div>
        {FEEDBACK_MODE === 'tally' ? (
          <a
            href={TALLY_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="suggestion-btn"
          >
            Share Idea ↗
          </a>
        ) : (
          <a href={MAILTO_LINK} className="suggestion-btn">
            Send Idea ✉️
          </a>
        )}
      </div>
    </section>
  )
}
