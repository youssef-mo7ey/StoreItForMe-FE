import { useRef } from "react";
import type { User } from "../contexts/AuthContext";
import { Menu } from "primereact/menu";
import { confirmDialog, ConfirmDialog } from "primereact/confirmdialog";

type UserProps = {
  user: User | null; // Match the type you are passing
  onLogout: () => void; // prop for handling logout
};

const UserCappsoule = ({ user, onLogout }: UserProps) => {
  const showMenu = useRef(null);

  const items = [
    {
      label: "Profile",
      icon: "pi pi-user",
    },
    {
      label: "Logout",
      icon: "pi pi-sign-out",

      command: () => {
        confirm1();
      },
    },
  ];
  const confirm1 = () => {
    confirmDialog({
      message: "Are you sure you want to Logout?",
      header: "Logout Confirmation",
      icon: "pi pi-exclamation-triangle",
      defaultFocus: "reject",
      acceptClassName: "p-button-sm p-button-danger",
      rejectClassName: "p-button-sm p-button-outlined mr-3",
      accept: () => {
        onLogout();
      },
      reject: () => {
        return;
      },
    });
  };

  return (
    <div className="relative">
      <div
        onClick={(event) => showMenu.current.toggle(event)}
        className="flex items-center space-x-3 p-2  cursor-pointer"
      >
        <div className="flex flex-col items-start">
          <p className="text-lg capitalize">{user?.name + " " + user?.lastName}</p>
          <p className="text-sm text-gray-500">{user?.email}</p>
        </div>
        <div>
          <i className="pi pi-angle-down"></i>
        </div>
      </div>
      <Menu
        popup
        ref={showMenu}
        popupAlignment="left"
        className="absolute top-0 left-0 mt-2"
        model={items}
      />

      <ConfirmDialog />
    </div>
  );
};

export default UserCappsoule;
