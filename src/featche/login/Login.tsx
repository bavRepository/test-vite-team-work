import { useAppDispatch } from "../../hooks/useAppDispatch.ts";
import { changeLogicLoginUserAC, selectLogin } from "../../app-slice.ts";
import { useAppSelector } from "../../hooks/useAppSelector.ts";

export const Login = () => {
  const dispatch = useAppDispatch();
  const inputLogic = useAppSelector(selectLogin);

  return (
    <div>
      Login
      <button
        onClick={() => dispatch(changeLogicLoginUserAC({ login: false }))}
      >
        CHANGE LOGIN LOGIC
      </button>
      {!inputLogic && <div>URAAAA FALSE </div>}
    </div>
  );
};
