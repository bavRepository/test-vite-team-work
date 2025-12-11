import {useAppDispatch} from "../hooks/useAppDispatch.ts";
import {changeLogicTab1UserAC, selectTab1} from "../app-slice.ts";
import {useAppSelector} from "../hooks/useAppSelector.ts";

export const Tab1 = () => {

    const dispatch = useAppDispatch();
    const tab1 = useAppSelector(selectTab1);
    return (
<div>TABS
<button onClick={()=>dispatch(changeLogicTab1UserAC({tab1: true}))}>CHANGE TAB1</button>
    {tab1 && <div>YEEEES!!!</div>}
</div>
    );
};