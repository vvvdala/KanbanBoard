import { useContext, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Context } from "../../../main";
import { toast } from "react-toastify";
import BoardService from "../../../services/BoardService";
import { observer } from "mobx-react-lite";

const InvitePage = observer(() => {
  const { token } = useParams();
  const navigate = useNavigate();
  const { authStore } = useContext(Context);

  useEffect(() => {
    console.log("isLoading:", authStore.isLoading, "isAuth:", authStore.isAuth);
    if (authStore.isLoading) return;

    const accept = async () => {
      try {
        const { data } = await BoardService.acceptInvite(token);
        navigate(`/board/${data.Id}`);
      } catch (error) {
        toast.error("Something went wrong :(");
        console.log(error);
      }
    };

    if (!authStore.isAuth) {
      localStorage.setItem("pendingInvite", token);
      navigate("/login");
      return;
    }

    accept();
  }, [token, authStore.isAuth, authStore.isLoading]);

  return <p>Join the board...</p>;
});

export default InvitePage;
