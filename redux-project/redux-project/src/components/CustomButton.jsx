function CustomButton({ button_text, button_bg_color }) {
  return (
    <button className={`${button_bg_color} p-4 m-4  rounded-4xl text-xs`}>
      {button_text}
    </button>
  );
}

export default CustomButton;
