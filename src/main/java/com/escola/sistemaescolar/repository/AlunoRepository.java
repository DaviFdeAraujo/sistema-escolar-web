package com.escola.sistemaescolar.repository;

import com.escola.sistemaescolar.model.Aluno;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AlunoRepository extends JpaRepository<Aluno, Long> {
}