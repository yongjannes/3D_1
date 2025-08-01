import { _decorator, Component, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('Player')
export class Player extends Component {

    // 先获取该节点的位置:节点.getPosition()
    // 再修改该节点的位置:节点.setPosition(pos.x, pos.y, pos.z - 1);
    //this.node节点本身

    @property//可以在编辑器显示，编辑
    Player_Speed: number = 30; // 汽车的速度

    start() {

    }

    update(deltaTime: number) {
        const pos = this.node.getPosition();
        const z = pos.z - deltaTime * this.Player_Speed;
        this.node.setPosition(pos.x, pos.y, z);

    }
}


