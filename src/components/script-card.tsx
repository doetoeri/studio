"use client";

import { useAppContext } from "@/contexts/app-context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { BookOpen } from "lucide-react";

const LeadFacilitatorScript = () => (
    <>
        <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
                <AccordionTrigger className="font-bold text-lg">5분 준비시간 체크리스트</AccordionTrigger>
                <AccordionContent>
                    <ol className="list-decimal list-inside space-y-2">
                        <li>
                            <strong>마이크 및 음향 체크 (30초)</strong>
                            <ul className="list-disc list-inside ml-4">
                                <li>마이크 음량 조절, 무선마이크 배터리 확인</li>
                                <li>"안녕하세요, 마이크 테스트입니다" 한 번 말해보기</li>
                            </ul>
                        </li>
                        <li>
                            <strong>실험 재료 최종 점검 (1분 30초)</strong>
                            <ul className="list-disc list-inside ml-4">
                                <li>알긴산나트륨 용액 농도 확인 (투명하고 점성 있는지)</li>
                                <li>젖산칼슘 용액 완전 용해 여부 확인</li>
                                <li>예비 오호 샘플 1개 미리 제작해서 시범용으로 준비</li>
                            </ul>
                        </li>
                        <li>
                            <strong>참가자 현황 파악 (1분)</strong>
                            <ul className="list-disc list-inside ml-4">
                                <li>어린이/초등생/중고생 비율 확인</li>
                                <li>보호자 동반 여부 체크</li>
                                <li>특별히 주의해야 할 참가자 있는지 확인 (알레르기 등)</li>
                            </ul>
                        </li>
                        <li>
                            <strong>진행 순서 및 시간 점검 (1분)</strong>
                            <ul className="list-disc list-inside ml-4">
                                <li>손목시계나 타이머 확인</li>
                                <li>30분 진행 스케줄 머릿속으로 점검</li>
                                <li>보조진행자와 아이컨택으로 준비상태 확인</li>
                            </ul>
                        </li>
                        <li>
                            <strong>안전장비 최종 확인 (1분)</strong>
                            <ul className="list-disc list-inside ml-4">
                                <li>응급처치 키트 위치 확인</li>
                                <li>손소독제, 물티슈 충분한지 체크</li>
                                <li>미끄럼방지 매트 제대로 깔려있는지 확인</li>
                            </ul>
                        </li>
                    </ol>
                </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
                <AccordionTrigger className="font-bold text-lg">오프닝 (0-3분)</AccordionTrigger>
                <AccordionContent className="space-y-2">
                   <p>"안녕하세요, 여러분! 오늘 저희와 함께 <strong>특별한 실험</strong>을 하게 된 걸 환영해요!</p>
                   <p>제가 지금 손에 들고 있는 게 뭔지 아시겠어요? <strong>[미리 만든 오호 샘플을 들어보이며]</strong></p>
                   <p>이게 바로 <strong>먹을 수 있는 물병, 오호</strong>예요! 신기하죠? 물이 투명한 막에 둘러싸여 있어요.</p>
                   <p>혹시 여러분 중에 하루에 플라스틱 물병을 몇 개나 사용하는 분 있나요? <strong>[손들어보라고 유도]</strong></p>
                   <p>네, 그럼 플라스틱 물병이 자연에서 썩는 데 얼마나 걸릴까요? <strong>[참가자 반응 들어보기]</strong></p>
                   <p>정답은 <strong>500년에서 1000년</strong>이에요! 우리가 오늘 마신 물병이 우리 증손자 세대까지도 남아있는 거죠.</p>
                   <p>그래서 영국의 똑똑한 대학생들이 이런 생각을 했어요. '달걀 노른자를 감싸고 있는 얇은 막처럼, 물을 감쌀 수 있는 먹을 수 있는 막을 만들면 어떨까?'</p>
                   <p>그렇게 탄생한 게 바로 <strong>오호</strong>예요! 이 오호는 <strong>4-6주면 자연분해</strong>되어서 지구를 아프게 하지 않아요."</p>
                </AccordionContent>
            </AccordionItem>
             <AccordionItem value="item-3">
                <AccordionTrigger className="font-bold text-lg">안전 교육 (3-5분)</AccordionTrigger>
                <AccordionContent className="space-y-2">
                   <p>"자, 실험을 시작하기 전에 <strong>안전 약속</strong> 몇 가지 해요!</p>
                   <p><strong>첫 번째!</strong> <strong>[손을 들어보이며]</strong> 손을 깨끗이 씻고 손소독제를 꼭 사용해주세요. 지금 보조 선생님들이 나눠드릴게요.</p>
                   <p><strong>두 번째!</strong> <strong>[앞치마를 펄럭이며]</strong> 앞치마와 장갑을 반드시 착용해주세요. 옷이 더러워질 수 있어서요.</p>
                   <p><strong>세 번째!</strong> 실험하는 동안 재료를 <strong>절대 입에 넣지 마세요</strong>. 나중에 완성되면 먹을 수 있지만, 지금은 실험용이라 위험해요.</p>
                   <p><strong>네 번째!</strong> 물을 많이 사용해서 바닥이 미끄러울 수 있어요. <strong>천천히 움직여주세요</strong>.</p>
                   <p><strong>다섯 번째!</strong> 특히 초등학교 친구들은 <strong>부모님과 함께</strong> 해주시고, 어려운 건 언제든지 <strong>'선생님 도와주세요!'</strong> 하고 불러주세요!"</p>
                </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4">
                <AccordionTrigger className="font-bold text-lg">과학원리 설명 (5-8분)</AccordionTrigger>
                <AccordionContent className="space-y-2">
                    <p>"자, 이제 <strong>오호의 비밀</strong>을 알려드릴게요!</p>
                    <p>오늘 우리가 사용할 방법을 <strong>분자요리</strong>라고 해요. 고급 레스토랑에서 요리사들이 인공 캐비어를 만들 때 사용하는 <strong>마법 같은 기술</strong>이죠!</p>
                    <p><strong>[어린이/초등생에게]</strong><br/>'두 가지 특별한 가루를 물에 녹이면, 서로 만났을 때 <strong>투명한 마법의 막</strong>이 생겨나요. 마치 비누방울 같지만 터지지 않는 아주 튼튼한 막이에요!'</p>
                    <p><strong>[중고등학생에게]</strong><br/>'좀 더 자세히 설명하면, <strong>알긴산나트륨</strong>과 <strong>젖산칼슘</strong>이 만나면 <strong>이온교환반응</strong>이 일어나요. 나트륨 이온과 칼슘 이온이 자리를 바꾸면서 <strong>알긴산칼슘</strong>이라는 고분자 그물구조를 만들어 물을 가두게 되는 거예요.'</p>
                    <p>두 재료 모두 해조류에서 추출한 <strong>천연 재료</strong>라서 안전하게 먹을 수 있어요!"</p>
                </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-5">
                <AccordionTrigger className="font-bold text-lg">1단계: 알긴산나트륨 용액 만들기 (8-18분)</AccordionTrigger>
                <AccordionContent className="space-y-2">
                    <p>"자, 이제 본격적인 실험 시작이에요!</p>
                    <p>먼저 <strong>알긴산나트륨</strong>이라는 해조류 추출물을 사용할 거예요. <strong>[소포장 봉지를 들어보이며]</strong></p>
                    <p>보조 선생님들이 나눠드리는 물 500ml에 이 하얀 가루를 넣고 <strong>열심히 저어주세요</strong>.</p>
                    <p><strong>중요한 포인트!</strong> 처음엔 뿌옇고 덩어리가 보이지만, <strong>15분 정도</strong> 꾸준히 저으면 투명하고 끈끈한 젤 같은 용액이 돼요.</p>
                    <p><strong>[돌아다니며 개별 격려]</strong><br/>'○○이, 정말 잘하고 있어요! 과학자가 된 기분이죠?'<br/>'처음엔 잘 안 녹는 게 정상이에요. 계속 저어보세요!'<br/>'와! 벌써 이렇게 투명해졌네요!'</p>
                    <p>기포가 생기면 잠시 놔두었다가 없애주시고요. 마치 <strong>슬라임</strong> 같은 느낌이 나면 성공이에요!"</p>
                </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-6">
                <AccordionTrigger className="font-bold text-lg">2단계: 젖산칼슘 용액 만들기 (18-23분)</AccordionTrigger>
                <AccordionContent className="space-y-2">
                    <p>"이제 두 번째 용액을 만들어볼까요!</p>
                    <p><strong>젖산칼슘</strong>은 칼슘 강화제로 사용되는 안전한 재료예요. 이건 알긴산나트륨보다 <strong>훨씬 빨리 녹아요</strong>.</p>
                    <p>새로운 용기에 물 300ml를 넣고, 젖산칼슘 5g을 넣어서 잘 저어주세요.</p>
                    <p><strong>[테이블을 돌아다니며]</strong><br/>'이번 건 금방 녹죠? 가루가 하나도 안 보이면 완성이에요!'<br/>'첫 번째 용액과는 색깔이 다르죠? 이것도 투명하지만 덜 끈끈해요.'"</p>
                </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-7">
                <AccordionTrigger className="font-bold text-lg">3단계: 오호 형성 (23-28분)</AccordionTrigger>
                <AccordionContent className="space-y-2">
                    <p>"드디어! <strong>가장 신나는 순간</strong>이 왔어요! 지금부터 <strong>마법</strong>이 일어날 거예요!</p>
                    <p><strong>[시범을 보이며]</strong><br/>제가 먼저 보여드릴게요. 큰 숟가락으로 <strong>알긴산나트륨 용액</strong>을 가득 떠서... 한 번에, 동그랗게 젖산칼슘 용액에 넣어줍니다!</p>
                    <p><strong>[실제로 오호를 만들며]</strong><br/>봐요! 숟가락에서 떨어지는 순간 투명한 막이 생기기 시작해요!</p>
                    <p>이제 <strong>5분 정도</strong> 기다려주세요. 그동안 막이 더 튼튼해져요.</p>
                    <p><strong>[참가자들 개별 지도하며]</strong><br/>'무서워하지 마세요! 천천히 넣어보세요.'<br/>'너무 빨리 넣으면 모양이 안 예뻐져요.'<br/>'실패해도 괜찮아요! 과학자들도 수백 번 실험해봤어요!'</p>
                    <p><strong>5분 후...</strong><br/>'이제 조심스럽게 건져올려볼까요? 체나 손으로 살살...'<br/>'터지면 다시 만들면 돼요! 그것도 과학 실험의 재미죠!'"</p>
                </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-8">
                <AccordionTrigger className="font-bold text-lg">완성 및 정리 (28-30분)</AccordionTrigger>
                <AccordionContent className="space-y-2">
                    <p>"와!! 여러분 모두 <strong>대단한 과학자</strong>가 되었네요!</p>
                    <p>완성된 오호를 살짝 눌러보세요. 탱탱하고 말랑말랑하죠?</p>
                    <p>이 작은 오호 하나가 <strong>플라스틱 물병 하나를 대체</strong>할 수 있어요.</p>
                    <p>여러분이 오늘 만든 이 작은 실험이 <strong>지구를 지키는 큰 힘</strong>이 되는 거예요!</p>
                    <p>집에 가셔서 가족들에게 <strong>환경보호의 중요성</strong>도 이야기해보시고, 오늘 배운 과학 원리도 자랑해보세요!</p>
                    <p><strong>질문 있으신 분?</strong> 궁금한 거 있으면 언제든지 물어보세요!</p>
                    <p>오늘 정말 수고하셨고, 모두 <strong>훌륭한 과학자</strong>였어요! 박수!"</p>
                </AccordionContent>
            </AccordionItem>
        </Accordion>
    </>
);

const AssistantFacilitatorScript = () => (
     <Accordion type="single" collapsible className="w-full">
        <AccordionItem value="item-1">
            <AccordionTrigger className="font-bold text-lg">5분 준비시간 체크리스트</AccordionTrigger>
            <AccordionContent>
                <ol className="list-decimal list-inside space-y-2">
                    <li>
                        <strong>테이블별 재료 세팅 완료 (2분)</strong>
                        <ul className="list-disc list-inside ml-4">
                            <li>각 테이블에 투명용기 2개씩 정확히 배치</li>
                            <li>큰 숟가락, 젓가락, 체 각 테이블에 2개씩 준비</li>
                            <li>키친타월, 물티슈 각 테이블 중앙에 배치</li>
                        </ul>
                    </li>
                    <li>
                        <strong>참가자 착석 및 안내 (1분 30초)</strong>
                        <ul className="list-disc list-inside ml-4">
                            <li>어린 참가자는 보호자와 함께 앉도록 안내</li>
                            <li>각 테이블 4-5명씩 균등 배치</li>
                            <li>"곧 시작하니까 편안히 앉아주세요" 안내</li>
                        </ul>
                    </li>
                    <li>
                        <strong>개별 참가자 사전 체크 (1분)</strong>
                        <ul className="list-disc list-inside ml-4">
                            <li>알레르기나 특이사항 있는 참가자 미리 파악</li>
                            <li>너무 어린 아이나 장애가 있는 참가자 위치 확인</li>
                            <li>적극적인 참가자와 소극적인 참가자 파악</li>
                        </ul>
                    </li>
                    <li>
                        <strong>예비 재료 준비 (30초)</strong>
                        <ul className="list-disc list-inside ml-4">
                            <li>소포장된 알긴산나트륨, 젖산칼슘 충분한지 재확인</li>
                            <li>물 보충용 페트병 근처에 준비</li>
                            <li>여분의 도구들 카트에 정리</li>
                        </ul>
                    </li>
                </ol>
            </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-2">
            <AccordionTrigger className="font-bold text-lg">참가자 맞이 및 준비 (0-3분)</AccordionTrigger>
            <AccordionContent className="space-y-2">
               <p>"안녕하세요! 여기 앉으시면 돼요!"</p>
               <p>"어린 친구는 부모님과 함께 앉아주세요!"</p>
               <p>"혹시 알레르기 있으신 분 계세요?"</p>
               <p><strong>[앞치마와 장갑 나눠주며]</strong><br/>"앞치마 사이즈는 어떤 걸로 드릴까요?"<br/>"장갑은 꼭 끼고 하셔야 해요!"<br/>"손소독제부터 사용해주세요!"</p>
            </AccordionContent>
        </AccordionItem>
         <AccordionItem value="item-3">
            <AccordionTrigger className="font-bold text-lg">1단계: 알긴산나트륨 용액 제조 보조 (8-18분)</AccordionTrigger>
            <AccordionContent className="space-y-2">
               <p><strong>[재료 배부하며]</strong><br/>"이 하얀 가루가 바로 알긴산나트륨이에요!"<br/>"물에 넣고 한 방향으로만 저어주세요!"<br/>"처음엔 뿌옇지만 계속 저으면 투명해져요!"</p>
               <p><strong>[개별 지도하며]</strong></p>
               <p><strong>어린이에게:</strong><br/>"우와! 정말 열심히 하고 있네요!"<br/>"엄마(아빠)랑 같이 저어볼까요?"<br/>"마치 요리하는 것 같죠?"</p>
               <p><strong>중고등학생에게:</strong><br/>"고분자 사슬이 물 분자들과 결합하는 과정이에요!"<br/>"점성이 높아지는 게 보이시죠?"<br/>"농도가 중요해서 정확히 측정해야 해요!"</p>
               <p><strong>[문제 해결]</strong><br/>덩어리가 많을 때: "괜찮아요! 더 세게 저어보세요!"<br/>너무 묽을 때: "알긴산나트륨을 조금 더 넣어볼까요?"<br/>포기하려는 참가자: "거의 다 됐어요! 조금만 더 해봐요!"</p>
            </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-4">
            <AccordionTrigger className="font-bold text-lg">2단계: 젖산칼슘 용액 제조 보조 (18-23분)</AccordionTrigger>
            <AccordionContent className="space-y-2">
                <p><strong>[새로운 재료 배부]</strong><br/>"이번에는 젖산칼슘이에요! 이건 금방 녹아요!"<br/>"새로운 용기에 물을 넣어드릴게요!"</p>
                <p><strong>[진행 상황 체크]</strong><br/>"다 녹았는지 확인해보세요!"<br/>"가루가 보이면 안 돼요!"<br/>"첫 번째 용액과 색깔이 다르죠?"</p>
            </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-5">
            <AccordionTrigger className="font-bold text-lg">3단계: 오호 형성 집중 지도 (23-28분)</AccordionTrigger>
            <AccordionContent className="space-y-2">
                <p><strong>[가장 중요한 단계 - 1:1 밀착 지도]</strong></p>
                <p><strong>시범 후 개별 지도:</strong><br/>"제가 옆에서 도와드릴게요!"<br/>"손을 여기에 놓고... 천천히 따라 해보세요!"<br/>"숟가락을 가득 채우고... 한 번에 넣어요!"</p>
                <p><strong>[실패 시 격려]</strong><br/>"괜찮아요! 처음에는 다들 그래요!"<br/>"다시 해봐요! 이번엔 더 천천히!"<br/>"과학 실험은 원래 여러 번 시도하는 거예요!"</p>
                <p><strong>[성공 시 축하]</strong><br/>"와! 대박! 정말 잘 만들었어요!"<br/>"완벽한 동그라미네요!"<br/>"이제 진짜 과학자가 됐어요!"</p>
            </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-6">
            <AccordionTrigger className="font-bold text-lg">정리 및 마무리 (28-30분)</AccordionTrigger>
            <AccordionContent className="space-y-2">
                <p><strong>[완성품 포장]</strong><br/>"완성된 오호를 이 봉지에 담아드릴게요!"<br/>"집에 가져가서 가족들에게 자랑해보세요!"</p>
                <p><strong>[정리 도움]</strong><br/>"사용한 도구는 여기에 놓아주세요!"<br/>"휴지나 쓰레기는 분리수거 해주세요!"<br/>"의자는 제자리에 넣어주세요!"</p>
                <p><strong>[마지막 인사]</strong><br/>"오늘 정말 수고하셨어요!"<br/>"집에 가서도 환경보호 실천해보세요!"<br/>"다음에 또 재미있는 실험으로 만나요!"</p>
            </AccordionContent>
        </AccordionItem>
    </Accordion>
);

export default function ScriptCard() {
    const { currentUser } = useAppContext();
    const isLead = currentUser.role === '진행자';

    return (
        <Card className="shadow-lg flex flex-col h-[32rem]">
            <CardHeader>
                <div className="flex items-center gap-3">
                    <BookOpen className="h-6 w-6 text-primary" />
                    <CardTitle>진행 대본 ({isLead ? "주 진행자" : "보조 진행자"})</CardTitle>
                </div>
            </CardHeader>
            <CardContent className="flex-1 overflow-hidden">
                <ScrollArea className="h-full pr-4">
                    {isLead ? <LeadFacilitatorScript /> : <AssistantFacilitatorScript />}
                </ScrollArea>
            </CardContent>
        </Card>
    );
}
