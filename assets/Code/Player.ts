import { _decorator, Collider, Component, input, Input, Label, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('Player')
export class Player extends Component {

    // 先获取该节点的位置:节点.getPosition()
    // 再修改该节点的位置:节点.setPosition(pos.x, pos.y, pos.z - 1);
    //this.node节点本身

    //脚本绑定组件： @property(类型) 对象名：类型=null
    @property(Node)
    C_Node: Node = null

    //赛车自身节点
    @property(Collider)
    Player_Node: Collider = null


    //提示框父节点 
    @property(Node)
    Tigs_Node: Node = null

    //提示框文本节点 
    @property(Label)
    Tigs_Label: Label = null


    @property//可以在编辑器显示，编辑
    Player_Speed: number = 30; // 汽车的速度
    Player_Move = { a: false, d: false };//控制移动
    // Player_Collider: Collider = null;//赛车自身节点碰撞组件

    Move = true//移动开关


    protected onLoad(): void {
        input.on(Input.EventType.KEY_DOWN, this.Key_Down, this)
        input.on(Input.EventType.KEY_UP, this.Key_Up, this)

        // this.Player_Collider = this.Player_Node.getComponent(Collider);
        this.Player_Node.on('onTriggerEnter', this.Start_collider, this);

    }

    protected onDestroy(): void {
        input.off(Input.EventType.KEY_DOWN, this.Key_Down, this)
        input.off(Input.EventType.KEY_UP, this.Key_Up, this)

        this.Player_Node.off('onTriggerEnter', this.Start_collider, this);

    }


    Start_collider(event) {
        this.Move = false;//碰撞触发后，关闭移动开关
        this.Tigs_Node.active = true;//显示提示框
        if (event.otherCollider.node.name == "Win") {
            this.Tigs_Label.string = "胜利";

        } else {
            this.Tigs_Label.string = "失败";

        }

    }




    Key_Down(key) {
        if (key.keyCode == 65) {
            this.Player_Move.a = true
        } else if (key.keyCode == 68) {
            this.Player_Move.d = true
        }
    }

    Key_Up(key) {
        if (key.keyCode == 65) {
            this.Player_Move.a = false
        } else if (key.keyCode == 68) {
            this.Player_Move.d = false
        }
    }

    start() {

    }

    update(deltaTime: number) {
        if (!this.Move) return;//如果移动开关为false，则不执行后续代码

        const P_Pos = this.node.getPosition();

        // if (P_Pos.z <= -240) {
        //     this.Move = false;//如果赛车位置小于-249，则关闭移动开关
        //     console.log("赛车到达终点");
        //     return;
        // }

        const C_POS = this.C_Node.getPosition();//获取相机节点的位置
        const Speed = deltaTime * this.Player_Speed;
        if (this.Player_Move.a && !this.Player_Move.d) {
            P_Pos.x -= Speed;
        } else if (this.Player_Move.d && !this.Player_Move.a) {
            P_Pos.x += Speed;
        }

        // if (P_Pos.x >= 3) {
        //     P_Pos.x = 3;
        // } else if (P_Pos.x <= -3) {
        //     P_Pos.x = - 3;
        // }

        P_Pos.x = Math.max(Math.min(P_Pos.x, 3), -3);//限制x轴的范围


        this.node.setPosition(P_Pos.x, P_Pos.y, P_Pos.z - Speed);
        this.C_Node.setPosition(C_POS.x, C_POS.y, C_POS.z - Speed);


    }
}


