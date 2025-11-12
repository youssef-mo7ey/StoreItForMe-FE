import { Button } from "primereact/button";
import { Tag } from "primereact/tag";
import React from "react";

const OrderCard = () => {
  return (
    <div>
      <div className="w-full rounded-lg bg-gray-100 p-4 px-6">
        <div className="top flex justify-between">
          <div className="left">
            <div className="flex items-baseline gap-2">
              <h2 className="text-lg">#1234</h2>
              <Tag value="New" severity="success"></Tag>
            </div>
            <div>
              <p className=" text-sm mt-1 text-gray-500">
                Nov2 2025 Bruc 121 Entre 2 Off-Dorm
              </p>
            </div>
          </div>
          <div className="right">
            <Button
              label="Continue"
              size="small"
              icon="pi pi-arrow-right"
              iconPos="right"
              className="app-button-primary"
            ></Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderCard;
