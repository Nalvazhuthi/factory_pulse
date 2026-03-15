import { DoorIcon, WallIcon, WindowIcon } from "../../assets/svg/ToolsIcons";
import styles from "./Tools.module.scss";

const Tools = () => {
  const tools = {
    wall: {
      icon: WallIcon,
      items: [
        { label: "Straight Wall", type: "wall-straight" },
        { label: "Curved Wall", type: "wall-curved" },
      ],
    },

    doors: {
      icon: DoorIcon,
      items: [
        { label: "Single Door", type: "door-single" },
        { label: "Double Door", type: "door-double" },
        { label: "Sliding Door", type: "door-sliding" },
      ],
    },

    windows: {
      icon: WindowIcon,
      items: [
        { label: "Square Window", type: "window-square" },
        { label: "Long Window", type: "window-long" },
      ],
    },
  };
  return (
    <div className={styles["tools-container"]}>
      {Object.entries(tools).map(([category, data], index) => {
        const Icon = data.icon;

        return (
          <div key={index} className={styles.tool}>
            {Icon && <Icon />}
            <div className={styles.title}>{category}</div>
          </div>
        );
      })}
    </div>
  );
};

export default Tools;
