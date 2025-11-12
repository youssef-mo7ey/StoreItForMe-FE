import { Badge } from "primereact/badge";
import { Button } from "primereact/button";
import OrderCard from "../../components/OrderCard";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className=" flex px-32 gap-4 ">
      <div className="w-3/4 mt-10 ">
        <div className="flex items-center justify-between">
          <h2 className="app-heading-1 flex items-center gap-2">
            My Orders <Badge value="2" severity="secondary" />
          </h2>
          <Button size="small" label="Create Order" onClick={() => navigate("/order/new")} className="app-button-primary" icon="pi pi-plus" />
        </div>
        <div className="h-100 overflow-y-auto py-2 flex flex-col gap-2">
          <OrderCard />
          <OrderCard />
          <OrderCard />
          <OrderCard />
          <OrderCard />
        </div>
      </div>
      <div className="w-1/4 mt-10">
        <div className="bg-gray-100 text-gray-500 p-4 rounded-lg">
          <h2 className="app-heading-2">Need Help</h2>
          <div className="flex items-center gap-2">
            <i className="pi pi-phone text-blue-600"></i>
            <span className="app-link">123456</span>
          </div>
          <p className="flex items-center gap-2">
            <i className="pi pi-envelope text-blue-600"></i>
            <span className="app-link">info@storeit4me.es</span>
          </p>
          <hr className="my-4" />
          <div className="flex flex-col gap-2 select-none">
            <div>
              FAQ <i className="pi pi-external-link cursor-pointer"></i>
            </div>
            <div>
              Packing Instructions{" "}
              <i className="pi pi-external-link cursor-pointer"></i>
            </div>
            <div>
              Privacy Policy{" "}
              <i className="pi pi-external-link cursor-pointer"></i>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
