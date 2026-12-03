---
title: 前景神经辐射场
lang: zh-CN
description: 学习在桌面采集前景辐射场，在本地网页工作台用原生医学渲染精调，并从未参与训练的视角验证细节。
navbar: true
aside: true
---

# 前景神经辐射场

<HandbookLanguage language="zh" peer-page="/medical-vis/Development_Manual/Radiance_Fields.html" />

下面的玉兔来自实际 SVPT 场景。先打开单文件模型体验补光和投影，再按步骤制作自己的模型。

![开启后打光和地面投影的实际玉兔查看器](/images/Development_Manual/radiance-fields/viewer.png)

下载模型（每份 675,141 字节） · [SVPT jade](/downloads/radiance-fields/jade.crnf) · [RC Manix](/downloads/radiance-fields/manix-rc.crnf) · [NS Manix](/downloads/radiance-fields/manix-ns.crnf)

## 在未参与训练的机位对照医学影像 <span id="field-medical-comparison" class="handbook-anchor" data-handbook-peer="field-medical-comparison"></span>

[![四组医学影像对照。左上为牙列与牙槽骨，右上为头颈与肩带骨骼，左下为脑 MRI 与病灶分区，右下为脑血管中央分叉。每组左侧为原生体渲染，右侧为神经辐射场。](/images/Development_Manual/radiance-fields/medical-comparison.jpg)](/images/Development_Manual/radiance-fields/medical-comparison.jpg)

每组左图为原生体渲染，右图为神经辐射场。两图使用同一未参与训练的机位、相同的曝光和裁框。放大可对照门齿间隙、MRI 黄色区域周围的红色细边，以及血管分叉间的空隙。[查看原图（1200 × 782）](/images/Development_Manual/radiance-fields/medical-comparison.jpg)。

## 边渲染边制作 <span id="field-capture" class="handbook-anchor" data-handbook-peer="field-capture"></span>

1. 使用启用了 `CRYSTAL_ENABLE_NEURAL_RENDERING=ON` 的版本，打开内置 **RC / Manix-EA**。先让整个头部进入画面，调好转换函数和灯光。观察空气和组织的分界：如果低强度区也完全不透明，模型会学进扫描盒的轮廓。
2. 在渲染窗口打开 **Data generation → DeepLearning Data → Foreground radiance field**，勾选 **Learn while rendering**。每完成原生渲染帧，前景观测数会随有效命中增加。如果一直为零，把可见组织移回画面，再检查不透明度曲线。
3. 缓慢绕头部观察，分别在侧面、后方、俯视和仰视位置停留。计数会包含同一部位的重复观测。只在正面累计很多帧，后脑仍可能缺少数据。
4. 取消勾选可暂停并保留当前模型。**Refine field** 会基于已有观测再优化 128 步。如果转动时耳廓消失，就重新开启学习，转到能看到耳廓的机位补采。只在原机位增加优化步数无法补全遮挡结构。调整原生布光或材质之前，先保存一个版本。
5. 点击 **Save field…**，选择新的 `.crnf` 文件名。内置 Demo 默认建议存到程序的 `Save` 目录。文件保存场域边界、原始曝光、占据掩码和网络权重，可以独立打开。本次训练的历史样本和优化器状态保留在当前采集会话内。

![实际 SVPT 虫珀渲染会话中，累计了 1883 个前景观测。](/images/Development_Manual/radiance-fields/capture-zh.png)

实际 SVPT 虫珀渲染会话中，累计了 1883 个前景观测。

## 在本地网页工作台精调医学场景 <span id="field-workbench" class="handbook-anchor" data-handbook-peer="field-workbench"></span>

先在原生渲染器里确定想保留的外观。以脑部 MRI 为例，配准的分割掩码在剖面上显示三个色区。转动原场景，找到能同时看清黄色核心、薄红边和邻近青色分支的角度。保存当前的剖切位置、掩码、转换函数、曝光和布光。不同角度下看到的这些细节就是训练目标。

1. 在存有场景、装有 CUDA 版 Crystal 的 Windows 电脑上，运行源码目录中的 `Support/GS3D/Start_CrystalGS_GUI.bat`，保持控制台打开，在浏览器中选择 **神经辐射场**。服务启动后也可在地址栏输入 `http://127.0.0.1:8765/?workflow=radiance`。若需使用其他 Release 版本，启动前将环境变量 `CRYSTAL_CMD` 设为该版本 `CrystalCmd.exe` 的绝对路径。计算在本机 GPU 上执行。
2. 选择刚保存的 XML 或 JSON，以及内置示例以外的一个已有输出目录。首次制作时，将 **继续训练已有模型** 留空，工作台会自动环绕原生场景生成种子。也可以选择在桌面渲染时勾选 **渲染时训练** 后保存的 `.crnf`。这种种子的覆盖范围取决于手动走过的机位，复用前先看背面和剖面是否齐全。配套场景的物体坐标、可见组织、转换函数、布光和曝光应与种子一致，这些条件需要自己核对。
3. 用 **快速预览** 检查路径和构图，用 **医学** 开始拟合解剖细节。下表给出最后一轮的设置。从头使用医学或精细预设、且最终边长超过 160 像素时，工作台先在 160 像素下精调，再按选定分辨率运行。提供已有种子时，直接按所选参数运行一轮。

| 预设 | 机位数 | 方形图像边长 | 原生每像素采样数 | 优化步数 |
| --- | ---: | ---: | ---: | ---: |
| 快速预览 | 16 | 96 像素 | 4 | 800 |
| 医学 | 90 | 320 像素 | 48 | 19,200 |
| 精细 | 128 | 384 像素 | 96 | 24,000 |

4. 点击 **开始训练辐射场**。采集时，每个原生像素记录物体坐标光线、线性前景颜色和覆盖率。精调时，Crystal 沿同一条光线合成辐射场，并依据与原生像素的差异调整颜色和不透明度。监视区按轮显示阶段进度，采集阶段计原生采样，优化阶段计训练步数。某一阶段报错时可在原生日志中查看原因。
5. 点击 **下载模型**，或从新建的任务目录打开 `refined.crnf`，将它拖入 Crystal 主页。先以 0 EV、关闭后打光查看脑部的背面和斜侧面。若红边在种子里可见，训练后却与黄区混成宽橙带，可以加大采集边长，或增加能看清红边的机位。如果原生渲染自身的高光一直闪动，先增加每像素采样数。如果种子的占据网格里完全缺少某块组织，就重新采集覆盖更全的种子。
6. 想再精调一次，点击 **用此模型继续训练**，每次只改一项设置。工作台会用已保存的权重启动新任务并重新采集。`training.json` 记录场景、种子和各轮参数。成功完成后还有 `result.json`。从头运行时，初始采集结束后会保留 `seed.crnf`。中途取消或重启服务后，可选择已有完整模型作为新任务的起点。

### 复现脑部 MRI 实例 <span id="field-medical-study" class="handbook-anchor" data-handbook-peer="field-medical-study"></span>

本次实测使用三阶段自定义参数。拿到本地医学示例包后，可在包目录的 PowerShell 中运行以下命令，将两处路径换成本机位置。

```powershell
python Tools/reproduce.py BraTS-MRI/recipe.json --release D:/Crystal/Release --output D:/Cases/BraTS-run-01
```

输出目录需要是新目录。脚本先以 384 个机位、192 像素边长采集种子，每机位优化 18 步，末尾再优化 2,200 步。第一轮用 56 个机位、160 像素、8 SPP 精调 6,500 步。第二轮用 90 个机位、320 像素、8 SPP 精调 14,000 步。每轮都读取上一轮的模型，最终生成 `final.crnf`。上表中的工作台“医学”预设采用自身的默认采样预算。

检查效果时，另选一对未参与训练的机位，使模型与原生渲染采用同一相机、显示曝光和补光设置。本例的两组水平角与仰角分别为 19.25°/7.75° 和 −161.5°/2.25°。原生前景参考图为 384 × 384 像素、128 SPP。下表对比初始种子与示例包内的最终模型。

| 指标 | 初始种子，机位一 / 机位二 | 最终模型，机位一 / 机位二 |
| --- | ---: | ---: |
| 前景显示 RGB 平均绝对误差（0–1） | 0.060 / 0.064 | 0.014 / 0.013 |
| 外轮廓交并比 | 0.972 / 0.970 | 0.993 / 0.992 |
| 彩色区域交并比 | 0.702 / 0.649 | 0.941 / 0.937 |
| 薄红色区域交并比 | 0.085 / 0.000 | 0.824 / 0.561 |

初始种子的外轮廓已经很接近，问题出在相邻标签的颜色扩散。精调后，两个机位都能分清黄色核心和青色分支，第二机位的细红边仍有局部平滑。RGB 误差统计原生前景内的预乘显示颜色。轮廓交并比使用 0.5 覆盖率阈值，彩色区域交并比使用相同的显示颜色阈值提取暖色与青色像素。这些数字衡量模型对彩色叠加效果的复现程度，原始分割边界可在源场景的掩码中核对。

## 检查三维结构、后打光和投影 <span id="field-viewer" class="handbook-anchor" data-handbook-peer="field-viewer"></span>

录制相机轨迹或回放训练项目时，在线采集会暂时等待。返回常规渲染模式后可以继续采集。

在 Crystal 主窗口选择 **View → Neural radiance field viewer**，也可以把 `.crnf` 拖入主页。左键拖动旋转，右键拖动平移，滚轮缩放。**Reset view** 恢复初始构图。先将曝光补偿设为 0 EV，查看原始光照下的正面和侧面轮廓。

打开 **Show field bounds**，检查主体在采集范围中占多少空间。如果细小结构缺失，回到原场景，从能看到它的方向补采。占据网格每轴 96 格，落在同一格内的多个细节仍可能合并。

勾选 **Relight foreground**，保持高度角不变，转动 **Light azimuth**。观察颅骨曲面明暗是否随光照方向移动，再关闭补光查看原始外观。单独改变 **Exposure (EV)** 可以区分整体变亮和光照方向变化。后打光以学习到的法线调制漫反射，原始布光产生的高光仍会保留。若要精确预测换灯后高光、折射和间接光的位置，请在原生场景换灯后重新采集。

勾选 **Ground and projected shadow**。降低灯的高度角，影子向背光方向拉长。提高高度角，影子会收回主体下方。查看器从地面沿光线方向累积场内不透明度，在回放时计算投影。地面、背景和包围框都由查看器绘制。

| 捕获的原始外观 | 显示场域边界 |
| --- | --- |
| ![原始外观](/images/Development_Manual/radiance-fields/captured.png) | ![包围框](/images/Development_Manual/radiance-fields/bounds.png) |

| 定向补光与地面投影 | 转动到另一个机位 |
| --- | --- |
| ![补光和地面影子](/images/Development_Manual/radiance-fields/relight.png) | ![另一个机位](/images/Development_Manual/radiance-fields/orbit.png) |

## 复现示例 <span id="field-orbit" class="handbook-anchor" data-handbook-peer="field-orbit"></span>

在 Release 目录运行，选择 Resources 以外的新文件名。四个数字依次是机位数、原生方形画面的边长、每个机位的优化步数和最后的精调步数。

```powershell
.\CrystalCmd.exe --radiance-field Resources/Examples-Demo/RC/Manix-EA-Scene.xml manix.crnf 144 192 16 1000
```

该命令在球面分布机位，与界面使用同一个前景采集模块。增加机位有助于补全覆盖，增加优化步数有助于拟合已观测的颜色和法线。采集面沿画面长边最多记录 192 个位置，更大的 Film 尺寸会改变采样步幅。

如需用内置 NS 颅骨复现，把命令中的 `RC/Manix-EA-Scene.xml` 换成 `NS/Manix-KM-Scene.xml`。半透明玉兔示例用 `SVPT/Jade-Bunny-SVPT-Scene.xml`。两者都保留路径前缀 `Resources/Examples-Demo/`，并各自选用新输出文件名。比较不同材质或光源时，将不同采集分别存档。

## 算法原理 <span id="field-method" class="handbook-anchor" data-handbook-peer="field-method"></span>

原生渲染器为每次采样提供配对的三维命中位置、观察方向、前景线性辐亮度、法线和覆盖率。直接看到的背景、SVPT 的展示地面以及可见灯具不提供前景颜色。环境光照到物体后产生的反射属于物体外观。多分辨率三维哈希编码为两个轻量网络提供空间特征。一个根据位置预测不透明度和法线，另一个还接收球谐编码的观察方向来预测颜色。查询未占据网格时返回透明值。

Crystal 使用原生渲染器内部的测量结果训练。确定性光线投射将合成覆盖率与代表位置配对。对于提供局部消光系数的体碰撞采样，训练器把消光换算为参考步长内的不透明度。颜色先在邻近位置与方向上以线性光能求均值，再进行 HDR 压缩。较粗的邻域为观测较少的方向提供稳定估计，较细的邻域保留局部色彩变化。

这能近似已观测物体的三维外观。一次投影无法唯一确定沿光线各层组织的消光系数，也无法完整还原琥珀内部的折射和光传输。`.nfield` 则记录固定构图下的小范围机位变化，会学习整幅 RGB 图像。多分辨率哈希编码的原理见 [Instant Neural Graphics Primitives 原论文及示例](https://nvlabs.github.io/instant-ngp/)。

## 对照原生积分器 <span id="field-validation" class="handbook-anchor" data-handbook-peer="field-validation"></span>

这三份模型均采用上面的 144 个机位和优化参数。测试另选两台相机（水平角/仰角分别为 19.25°/7.75° 和 −161.5°/2.25°），以 192 × 192、96 SPP 的原生前景为参考。表中每格按这两台相机的顺序列出结果。IoU 在覆盖率 0.5 处分割轮廓，1 代表完全重合。RGB 误差为原生前景内、在黑底上合成后的 0–1 显示颜色平均绝对误差，越小越好。

| 场景 | 轮廓 IoU | 前景 RGB 误差 |
| --- | --- | --- |
| RC Manix | 0.873 / 0.886 | 0.057 / 0.053 |
| NS Manix | 0.950 / 0.905 | 0.118 / 0.109 |
| SVPT 玉兔 | 0.950 / 0.943 | 0.174 / 0.178 |

| NS 原生前景 | 同机位的辐射场 |
| --- | --- |
| ![原生采样](/images/Development_Manual/radiance-fields/native-ns.png) | ![模型输出](/images/Development_Manual/radiance-fields/field-ns.png) |

侧边支架和眼眶附近的细节在模型中更柔和。玉兔的轮廓接近原生参考，但透明材质内部的明暗误差更大。可换到相反方向再次检查轮廓，并回到原生渲染器确认精细结构。
