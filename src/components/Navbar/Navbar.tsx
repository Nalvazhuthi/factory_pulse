import styles from "./Navbar.module.scss";
import userImage from "../../assets/images/common/userImage.jpeg";
import { LogoIcon } from "../../assets/svg/ExportSvg";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const [selectedModule, setSelectedModule] = useState("builder");

  const options = [
    { label: "builder", route: "/" },
    { label: "layout", route: "/layout" },
  ];
  return (
    <div className={styles["navbar-container"]}>
      <div className={styles.left}>
        <div className={styles.logo}>
          <div className="icon">
            <LogoIcon />
          </div>
          <label htmlFor="">Factory Pulse</label>
        </div>{" "}
      </div>

      <div className={styles.middle}>
        <div className={styles["options-container"]}>
          {options.map((option, index) => (
            <div
              key={index}
              className={`${styles.option} ${selectedModule === option.label ? styles.selected : ""}`}
              onClick={() => {
                navigate(option.route);
                setSelectedModule(option.label);
              }}
            >
              {option.label}
            </div>
          ))}
        </div>
      </div>

      <div className={styles.right}>
        <div className={styles["icons-container"]}>
          <div className="icons"></div>
        </div>

        <div className={styles["user-details-container"]}>
          <img src={userImage} alt="" />
          <div className={styles["user-details"]}>
            <div className={styles["user-name"]}>nalvazhuthi</div>
            <div className={styles["user-role"]}>admin</div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Navbar;
