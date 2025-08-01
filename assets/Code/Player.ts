import { _decorator, Collider, Component, director, input, Input, Label, Node, EDITOR } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('Player')
export class Player extends Component {

    // 重新开始方式1：
    // 1，隐藏提示框节点
    // 2，初始化赛车位置
    // 3，初始化相机位置
    // 4，开启移动开关

    // 重新开始方式2：
    // 通过加载场景/切换场景实现
    // 语句：director.loadScene('场景名称')   director需导包
    // 优点：简单直接，适合小游戏
    // 缺点：如果场景内容太多，可能加载时间稍长，占用性能。


    // 先获取该节点的位置:节点.getPosition()
    // 再修改该节点的位置:节点.setPosition(pos.x, pos.y, pos.z - 1);
    //this.node节点本身

    //脚本绑定组件： @property(类型) 对象名：类型=null
    @property(Node)
    C_Node: Node = null

    //赛车自身节点
    @property(Collider)
    Player_Node: Collider = null

    //游戏选择节点 
    @property(Node)
    Game_Node: Node = null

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

    isGameStarted = false; // 游戏是否已开始


    protected onLoad(): void {
        input.on(Input.EventType.KEY_DOWN, this.Key_Down, this)
        input.on(Input.EventType.KEY_UP, this.Key_Up, this)

        // this.Player_Collider = this.Player_Node.getComponent(Collider);
        this.Player_Node.on('onTriggerEnter', this.Start_collider, this);

        // 显示难度选择界面
        this.Game_Node.active = true;
        this.Tigs_Node.active = false; // 确保提示框不显示

    }

    protected onDestroy(): void {
        input.off(Input.EventType.KEY_DOWN, this.Key_Down, this)
        input.off(Input.EventType.KEY_UP, this.Key_Up, this)

        this.Player_Node.off('onTriggerEnter', this.Start_collider, this);

    }

    Select_Change(btn, e: String) {
        console.log("选择的难度是：" + e);
        if (e == "简单") {
            this.Player_Speed = 10;
        } else if (e == "困难") {
            this.Player_Speed = 30;
        } else {
            console.warn("未知的难度选项:", e);
            return; // 如果传入无效的难度选项，则不重新开始游戏
        }
        this.New_Game(); // 调整难度后重新开始游戏
        this.Game_Node.active = false; // 隐藏难度选择界面
        this.isGameStarted = true; // 设置游戏为已开始状态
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


    New_Game() {
        // 重新开始方式1：
        // 1，隐藏提示框节点
        this.Tigs_Node.active = false;
        // 2，初始化赛车位置
        this.node.setPosition(0.225, 0.778, -2.044);//将赛车位置初始化为(0,0,0)
        // 3，初始化相机位置
        this.C_Node.setPosition(-0.025, 14.25, 20.978);//将相机位置初始化为(0,0,0)
        // 4，开启移动开关
        this.Move = true;
        // 5，重新显示难度选择界面
        this.Game_Node.active = true; // 显示难度选择界面
        this.isGameStarted = false; // 游戏未开始状态，等待用户选择难度
    }

    // New_Game() {
    //     // 重新开始方式2：
    //     // 通过加载场景/切换场景实现
    //     director.loadScene('scene');
    //     // 语句：director.loadScene('场景名称')   director需导包
    //     // 优点：简单直接，适合小游戏
    //     // 缺点：如果场景内容太多，可能加载时间稍长，占用性能。

    // }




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

        // 如果游戏未开始，直接返回
        if (!this.isGameStarted) return;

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


