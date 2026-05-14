
const CustomButton = ({
  text,
  variant = "primary",
  iconClass,
  icon,
  textClass = "",
  svgIcon,
  disabled = false,
}) => {
  return (
    <button className={`custom-button ${variant}`} disabled={disabled}>
      {iconClass && <i className={`ri-${iconClass} button-icon`}></i>}
      {icon && icon}
      {text && <span className={textClass}>{text}</span>}
      {svgIcon && <img src={svgIcon} />}
    </button>
  );
};

export default CustomButton;
