package org.joonzis.service;

import org.joonzis.domain.MemberVO;
import org.joonzis.mapper.MemberMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class MemberServiceImpl implements MemberService {

	@Autowired PasswordEncoder passwordEncoder;
	
    private final MemberMapper memberMapper;

    @Override
    public void join(MemberVO vo) {
        int count = memberMapper.countByUserid(vo.getUserId());
        if (count > 0) {
            throw new RuntimeException("이미 존재하는 아이디입니다.");
        }
        String encodedPw = passwordEncoder.encode(vo.getUserPw());
        vo.setUserPw(encodedPw);

        memberMapper.insertMember(vo);
        memberMapper.insertAuth(vo.getUserId()); // 권한 테이블에 userId만 저장
    }

    
    @Override
    public boolean isDuplicateId(String userid) {
        return memberMapper.countByUserid(userid) > 0;
    }
    

}

