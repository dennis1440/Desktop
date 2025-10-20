function customButton({
  button_text,
  button_bg_color,
  button_text_size,
  handleButtonClicked,
}) {
  return (
    <button
      onClick={handleButtonClicked}
      className={`font-mono p-2 text-white ${button_bg_color} ${button_text_size} rounded-md m-4`}
    >
      {button_text}
    </button>
  );
}

export default customButton;
